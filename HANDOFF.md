# MD2WA deployment

GitHub Pages serves https://ramiwi.github.io/md2wa/ from the root of `main` in the public `ramiwi/md2wa` fork. The site has no build dependencies.

The service worker resolves cached files against its registration scope and limits cleanup to this app's caches. The existing artwork is packaged as PNG icons at the dimensions declared in the manifest. The local service worker checks passed for both a domain root and the `/md2wa/` project path.

The deployment from `6fb2dba` completed on December 7, 2026. Chrome verified Markdown conversion, service-worker activation, and conversion after an offline navigation. There are no open deployment items.
