# Code for Deaf

**English** | [日本語](README.ja.md)

Building a future for Deaf people through open source.

Code for Deaf (CfD) is a Deaf-led open source community. We build, share, and improve tools for everyday life. In this repository, we develop the community’s official website together. It introduces our work, our projects, and ways to take part. You can contribute an idea, a design, a translation, a test, or code.

## Local development

Use Node.js 24.19.0 and npm. If you use nvm, run `nvm install` and `nvm use` from the repository root.

```sh
git clone https://github.com/codefordeaf/website.git
cd website
npm ci
npm run dev
```

The terminal shows the development server URL. Use the following commands to build and preview the static site locally.

```sh
npm run build
npm run preview
```

## Technology and files

Astro and TypeScript generate static HTML. The project listings use Astro Content Collections. We bundle the M PLUS 1 Code heading font from Fontsource. The page also works with JavaScript disabled.

The site uses Tailwind CSS v4. Adjust spacing and layout with utility classes in the Astro files. Shared colors, fonts, buttons, and responsive breakpoints are defined in `src/styles/site.css`.

After Astro renders the Markdown, `npm run build` collects the characters used in headings and `.font-code` labels from the generated HTML and creates WOFF2 font subsets for the site. Changes to the site copy or project listings are reflected in the next build. During development, `npm run dev` uses the full Fontsource font so newly typed characters appear immediately.

| File or directory | Purpose |
| --- | --- |
| `src/pages/index.astro` | Home page and metadata |
| `src/pages/404.astro` | Not-found page served by Cloudflare Pages |
| `src/pages/sitemap.xml.ts`, `src/pages/robots.txt.ts` | Static sitemap and crawl rules generated using the configured site URL |
| `src/styles/site.css` | Tailwind theme, shared styles, and illustration styling |
| `src/content/projects/*.md` | One file per project listed on the site |
| `src/content/projects/ja/`, `src/content/projects/en/` | Japanese and English examples of a project listing |
| `src/content.config.ts` | Project metadata validation |
| `src/components/ProjectListing.astro` | Renders each entry in the project list |
| [Japanese template](templates/ja/project.md) and [English template](templates/en/project.md) | Templates for submitting a project |
| `public/` | Illustrations, social sharing image, and font license |
| `dist/` | Build output (excluded from Git) |

## Contributing

You can use Japanese or English in issues, pull requests, and discussions. Posts written entirely in Japanese are welcome.

To list a project, copy a template, add one Markdown file, and open a pull request. We welcome open source projects developed outside the Code for Deaf GitHub organization, as well as improvements to the site’s design, wording, and accessibility. [Contributing guide](CONTRIBUTING.md) · [GitHub organization](https://github.com/codefordeaf)

## Deploying to Cloudflare Pages

1. In the dedicated Code for Deaf Cloudflare account, choose **Workers & Pages → Create application → Pages** and import an existing Git repository.
2. Connect the public GitHub repository `codefordeaf/website` and use the settings below. Once the repository is public, set `PUBLIC_SOURCE_URL` to its URL to show a source code link in the footer.
3. Check the URL assigned by Pages and set the build environment variable `SITE_URL` to the official public URL. On the next deployment, the canonical URL, Open Graph, and Twitter Card metadata will all point to that site.

| Setting | Value |
| --- | --- |
| Suggested project name | `codefordeaf` |
| Production branch | `main` |
| Framework preset | Astro |
| Root directory | Repository root (leave blank) |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Node.js | `NODE_VERSION=24.19.0` |
| `SITE_URL` | Absolute URL of the public site. The default is `https://codefordeaf.pages.dev/`. |
| `PUBLIC_SOURCE_URL` | Set to `https://github.com/codefordeaf/website` once the repository is public. The footer link is hidden when this is unset. |

[Cloudflare Pages Git integration](https://developers.cloudflare.com/pages/get-started/git-integration/) · [Build configuration](https://developers.cloudflare.com/pages/configuration/build-configuration/)

## License

- The website’s source code is licensed under the [MIT License](LICENSE).
- The source code license excludes creative works such as the site’s text, illustrations, and wordmark. The hero and social sharing images use illustrations generated for this site.
- The GitHub icon (Invertocat) is a trademark of GitHub, Inc. We use the [official artwork](https://brand.github.com/foundations/logo) for links to GitHub.
- M PLUS 1 Code is a typeface by The M+ FONTS Project Authors. We distribute the [full SIL Open Font License 1.1 and copyright notice](public/licenses/M-PLUS-1-Code.txt) with the site.
- The source code and icons of listed projects belong to their respective rights holders. Each project sets its own terms of use.
