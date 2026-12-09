# Physics Agent Atlas

A standalone, accessible field guide to AI agents and related systems in physics, styled as a companion to [Lean Physics Atlas](https://physsz.github.io/lean-physics-atlas/).

The 9 December 2026 edition contains **73 records across ten subject groups**: 39 agent studies, 5 generative models, 15 non-LLM comparators, 9 benchmarks and 5 tools. It reconciles all 39 entries of *Quantum Index · Agent research atlas* (22 November 2026), splits three bundled records, and adds 31 records from wider searches.

Every entry has attribution, primary sources, a review date, publication status, review depth and limitations. This is a targeted survey, not an exhaustive literature review or independent replication. See [PROVENANCE.md](PROVENANCE.md).

## Use

Open `index.html` in a browser. Search, subject/kind/method/evidence filters, cards, compact view and JSON download work without a server or network. Source links require the internet. All records remain readable when JavaScript is disabled.

The website uses system fonts, inline original SVG illustrations, embedded CSS and embedded data. There are no external runtime assets, analytics, accounts, package dependencies or background requests. Native links, labels, disclosure controls, keyboard focus indicators, live result counts and reduced-motion styling support accessibility; this is not a formal accessibility certification.

## Edit and rebuild

1. Edit `data/catalogue.json` for records, `data/subjects.json` for field descriptions, and `data/review.json` for the original-entry audit and search history.
2. Change layout and prose in `site-src/template.html`, styling in `site-src/style.css`, interactions in `site-src/app.js`, and illustrations in the SVG files.
3. Run `node scripts/build.mjs` using a current Node.js installation. No dependency installation is needed.
4. Open the regenerated `index.html`, check the affected filters and source links, and commit both the source files and generated page.

The build validates unique record IDs, categories, required metadata, HTTPS source links, and reconciliation of the 39 original records. `index.html` is generated: direct edits to it will be replaced at the next build.

## Data fields

| Field | Meaning |
| --- | --- |
| `id`, `name` | Stable page anchor and display name |
| `subjects` | One or more editorial subject groups shared with Lean Physics Atlas |
| `kind` | Main role: agent study, generative model, non-LLM comparator, benchmark or tool |
| `method` | Primary computational approach; distinct from the record's role |
| `evidence` | Array of reported evaluation settings; not an independent certification |
| `summary`, `limits` | Task and result scope, followed by qualifications |
| `credit`, `publicationStatus` | Source attribution and publication category at review |
| `sources` | Labeled primary-source URLs; version links where established |
| `checked`, `verification` | Review date and review depth |
| `origin` | Original quantum catalogue recheck or expanded field coverage |

`Full paper` means relevant full-text material was consulted, not that every section, derivation or supplementary file was audited. The `Lab experiment` label can include analysis of recorded measurements; the card states whether control was live. Multi-subject counts overlap.

## GitHub Pages

The repository is designed for **Settings → Pages → Deploy from a branch → main → /(root)**. The root `index.html` and `.nojekyll` are ready to serve. No build workflow or hosted application service is required.

Expected public address after a successful Pages deployment: `https://physsz.github.io/physics-agent-atlas/`. Deployment status must be checked in GitHub; the presence of this address in source documentation is not itself deployment evidence.

## Attribution

Site code, original editorial summaries and SVG artwork are provided under the included MIT license. The shared visual system derives from Lean Physics Atlas. Research papers, repository contents, project names and trademarks remain with their original authors and owners; this site's license does not relicense those materials. Links and bibliographic facts preserve attribution. No affiliation with the listed projects is implied.

Private working evidence, QA output and development journals are excluded through `.gitignore`.
