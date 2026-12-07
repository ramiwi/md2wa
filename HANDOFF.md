# MD2WA deployment

The public `ramiwi/md2wa` fork is the GitHub Pages target. Publish the root of `main` at https://ramiwi.github.io/md2wa/. GitHub Pages can serve this app directly from the branch.

The service worker resolves cached files against its registration scope and limits cleanup to this app's caches. The existing artwork is packaged as PNG icons at the dimensions declared in the manifest. The local service worker checks passed for both a domain root and the `/md2wa/` project path.

Open items include enabling GitHub Pages and verifying the live app.
