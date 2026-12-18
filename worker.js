export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    const slugParam = url.searchParams.get("slug");
    if (url.pathname === "/post.html" && slugParam) {
      const clean = slugParam.toLowerCase().trim();
      const compareSlugs = [
        "algomo-vs-tidio",
        "signeasyvsdropbox",
        "signeasy-vs-dropbox-sign",
        "notion-vs-clickup"
      ];
      const section = compareSlugs.includes(clean) ? "compare" : "reviews";
      return Response.redirect(`https://b2bstacks.in/${section}/${clean}/`, 301);
    }

    const match = url.pathname.match(/^\/(reviews|compare)\/([a-z0-9-]+)\/?$/i);
    if (match) {
      const postUrl = new URL("/post.html", url.origin);
      const assetRes = await env.ASSETS.fetch(postUrl);
      return new Response(assetRes.body, {
        status: 200,
        headers: {
          "content-type": "text/html; charset=utf-8",
          "cache-control": "public, max-age=3600"
        }
      });
    }

    return env.ASSETS.fetch(request);
  }
};
