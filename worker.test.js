import test from "node:test";
import assert from "node:assert/strict";
import worker from "./worker.js";

function makeEnv() {
  return {
    ASSETS: {
      fetch: async (request) => new Response(`NOVA app: ${new URL(request.url).pathname}`, {
        headers: { "Content-Type": "text/plain" }
      })
    }
  };
}

test("health confirms that NOVA is temporarily public", async () => {
  const response = await worker.fetch(new Request("https://nova.example/health"), makeEnv());
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { ok: true, access: "public", loginEnabled: false });
});

test("the Personal AI home page is served without authentication or Supabase configuration", async () => {
  const response = await worker.fetch(new Request("https://nova.example/"), makeEnv());
  const html = await response.text();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("Content-Type"), /text\/html/);
  assert.match(html, /Prasad Kundar — Personal AI/);
  assert.match(html, /Your ideas\./);
  assert.match(html, /noteForm/);
  assert.doesNotMatch(html, /SUPABASE_ANON_KEY|SUPABASE_URL/);
});

test("application routes are served publicly without a login redirect", async () => {
  const response = await worker.fetch(new Request("https://nova.example/settings"), makeEnv());
  assert.equal(response.status, 200);
  assert.equal(await response.text(), "NOVA app: /settings");
});

test("old login and OAuth callback URLs redirect to the app", async () => {
  for (const path of ["/login", "/auth/callback"]) {
    const response = await worker.fetch(new Request(`https://nova.example${path}`), makeEnv());
    assert.equal(response.status, 302);
    assert.equal(response.headers.get("Location"), "https://nova.example/");
  }
});
