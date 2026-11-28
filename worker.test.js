import test from "node:test";
import assert from "node:assert/strict";
import worker from "./worker.js";

const baseEnv = {
  SUPABASE_URL: "https://nova-test.supabase.co",
  SUPABASE_ANON_KEY: "test-anon-key",
  NOVA_ALLOWED_EMAILS: "owner@example.com, second@example.com"
};

test("health reports authentication as unavailable when the allowlist is missing", async () => {
  const response = await worker.fetch(
    new Request("https://nova.example/health"),
    { ...baseEnv, NOVA_ALLOWED_EMAILS: "" }
  );

  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { ok: true, authConfigured: false });
});

test("health reports authentication as configured when all required values exist", async () => {
  const response = await worker.fetch(
    new Request("https://nova.example/health"),
    baseEnv
  );

  assert.deepEqual(await response.json(), { ok: true, authConfigured: true });
});

test("session creation fails closed when the allowlist is missing", async () => {
  const response = await worker.fetch(
    new Request("https://nova.example/auth/session", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ access_token: "token", refresh_token: "refresh" })
    }),
    { ...baseEnv, NOVA_ALLOWED_EMAILS: "" }
  );

  assert.equal(response.status, 503);
});

test("session creation accepts an allowlisted email case-insensitively", async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () => new Response(
    JSON.stringify({ id: "user-1", email: " OWNER@EXAMPLE.COM " }),
    { status: 200, headers: { "Content-Type": "application/json" } }
  );

  try {
    const response = await worker.fetch(
      new Request("https://nova.example/auth/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ access_token: "valid-token", refresh_token: "valid-refresh" })
      }),
      baseEnv
    );

    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { ok: true });
    assert.match(response.headers.get("Set-Cookie") || "", /nova_at=valid-token/);
    assert.match(response.headers.get("Set-Cookie") || "", /HttpOnly/);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("session creation rejects a Google account outside the allowlist", async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () => new Response(
    JSON.stringify({ id: "user-2", email: "someone@example.com" }),
    { status: 200, headers: { "Content-Type": "application/json" } }
  );

  try {
    const response = await worker.fetch(
      new Request("https://nova.example/auth/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ access_token: "valid-token", refresh_token: "valid-refresh" })
      }),
      baseEnv
    );

    assert.equal(response.status, 403);
  } finally {
    globalThis.fetch = originalFetch;
  }
});
