# Contributing to Code for Deaf

**English** | [日本語](CONTRIBUTING.ja.md)

You can contribute by listing a project, improving the website, translating, or checking accessibility. Share ideas and report bugs in this repository’s issues. For a specific change, open a pull request.

You can use Japanese or English in issues, pull requests, and discussions. Posts written entirely in Japanese are welcome.

## List a project

1. Fork this repository and create a working branch.
2. Copy the [English](templates/en/project.md) or [Japanese](templates/ja/project.md) template to `src/content/projects/<project-name>.md` and remove the language switcher at the start of the Markdown body. Choose a unique filename using lowercase letters, digits, and hyphens.
3. Fill in the YAML fields between the opening and closing `---` lines. In the Markdown body below, describe how people use the project or why you built it. This text appears in the project list.
4. Run `npm ci` and `npm run build`, then check the project list with `npm run preview`. Commit your changes and open a pull request against `main`. You can also add the Markdown file and open a pull request with GitHub’s web editor.

| Field | Required | Description |
| --- | :---: | --- |
| `name` | Yes | Display name |
| `summary` | Yes | One sentence describing who the tool is for and what it helps them do |
| `platform` | Yes | Supported platform (e.g. macOS) |
| `category` | Yes | Project category (e.g. Accessibility) |
| `status` | Yes | `coming-soon` if preparing for release, or `released` if already available |
| `japaneseName` | | Alternative name in Japanese |
| `repository`, `website` | | HTTP(S) URLs for the repository and official website, once confirmed public |
| `license`, `maintainer` | | Confirmed license name and a maintainer name that can be published |
| `icon` | | Image path relative to the Markdown file, e.g. `./assets/my-tool.png`. Include an image you can publish in the same pull request. |

You can omit optional fields entirely. Leave out unconfirmed links and add them once they are public. Open source projects run by other organizations or individuals are welcome. Listing a project leaves its ownership and governance with the people who run it.

The site lists files directly under `src/content/projects/` in order by project name. There are no individual project pages. The `ja/` and `en/` directories contain examples for the documentation. A misspelled field or a missing required field will stop the build. The error message identifies the file and field to fix. [Otosata example](src/content/projects/en/otosata.md)

## Improve the website

Describe the purpose of your change and how to verify it in the pull request. For layout or interaction changes, check readability on a small screen, Tab key navigation, and visible keyboard focus. If you are still exploring an idea, open an issue describing the context or the problem you would like to solve.
