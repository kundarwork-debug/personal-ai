function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store"
    }
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/health") {
      return json({ ok: true, access: "public", loginEnabled: false });
    }

    // Keep old bookmarks working while the sign-in screen is temporarily disabled.
    if (url.pathname === "/login" || url.pathname === "/auth/callback") {
      return Response.redirect(new URL("/", request.url), 302);
    }

    // Authentication is intentionally disabled while NOVA is being built.
    // Reintroduce an access gate before adding private or personal data.
    return env.ASSETS.fetch(request);
  }
};
