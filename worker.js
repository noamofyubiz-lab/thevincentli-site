export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === "www.thevincentli.com" || url.hostname.endsWith(".workers.dev")) {
      url.hostname = "thevincentli.com";
      return Response.redirect(url.toString(), 301);
    }
    return env.ASSETS.fetch(request);
  },
};
