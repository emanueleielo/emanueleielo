# Professional site source

Buildless output: English and Italian homepages and paired technical notes. Source stays here so profile README, hosting and the existing sites are untouched. Only public, linked professional information is included. The technical note presents a test plan, not benchmark results.

Requires Node.js 20+; no npm dependencies.

```sh
cd docs/profile-site
node build.mjs --check
SITE_URL=https://example.com/ node build.mjs --check
SITE_URL=https://example.com/subpath/ node build.mjs --check
node build.mjs
python3 -m http.server 8000 --directory dist
```

Open `http://localhost:8000/` and `http://localhost:8000/it/`. Without `SITE_URL`, output is protected from indexing with a robots meta tag and a blocking robots.txt; no production canonical or sitemap is emitted. The test verifies language pairs, links, expected structural SEO and basic landmarks, not Google indexing or citation.

## Publish once the origin is decided

1. Choose one HTTPS origin you control. GitHub Pages needs a hosting decision: this repository is the GitHub profile README repository, **not** the special `emanueleielo.github.io` user-site repository. Pages using this repository would have a project path by default; to use a clean, free user-site root, create a separate `emanueleielo.github.io` repository and enable Pages there. No repository, domain or Pages configuration is created by this source.
2. Build with the actual public URL, preserving any project subpath: `SITE_URL=https://actual-origin.example/ node build.mjs`. Publish **the contents of `dist`**, not the source folder. The output includes `.nojekyll` and works on GitHub Pages or a generic static host. Put redirects and TLS on the host. For GitHub Pages, see the [publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) and [HTTPS](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https) docs.
3. Smoke-test the four public URLs, their self-canonicals, both directions of the language switch, TLS and `/sitemap.xml`. For a subpath deploy, the root robots.txt is controlled by the parent origin; do not assume the generated subpath robots.txt has root scope. For ChatGPT search eligibility, permit OAI-SearchBot at both the crawl policy and CDN layers; training preferences for GPTBot are separate. See [OpenAI crawlers](https://developers.openai.com/api/docs/bots).
4. Verify the property in Google Search Console and submit the sitemap. Link to the public site from GitHub and CianaParrot when the production URL works. The current CianaParrot docs and README already attribute the project. Its separate marketing homepage needs a source/hosting check for a visible author link.

Track branded vs non-branded impressions and clicks, relevant landing pages and referral traffic. Compare snapshots at 30 and 60 days; search/citation presence is not guaranteed.
