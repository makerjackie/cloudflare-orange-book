const BOOK_HTML_PATH = "/cloudflare-orange-book-full";
const BOOK_PDF_PATH = "/cloudflare-orange-book-full.pdf";

function assetRequest(request, pathname) {
  const url = new URL(request.url);
  url.pathname = pathname;
  url.search = "";
  return new Request(url, request);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/" || url.pathname === "/index.html" || url.pathname === "/read") {
      return env.ASSETS.fetch(assetRequest(request, BOOK_HTML_PATH));
    }

    if (url.pathname === "/pdf" || url.pathname === "/download") {
      return env.ASSETS.fetch(assetRequest(request, BOOK_PDF_PATH));
    }

    return env.ASSETS.fetch(request);
  },
};
