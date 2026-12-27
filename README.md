# AI Legal Clause Explainer: Plain English Contract Sketch

Next.js sketch that turns a pasted contract clause into a plain English explanation and a red flag list, with PDF export.

Full write-up: https://muhammadrauf.com/ai-legal-clause-explainer-plain-english-red-flags/

## Honest scope, read first

Checked on 2026-12-27 by static trace. Dependencies, the app, the model, and PDF generation were not run. This tool is not legal advice.

Credit where due: the interface carries a persistent non-dismissible banner saying AI translations are estimates, do not replace professional legal counsel, and do not sign contracts based solely on this tool. Keep that banner.

With no model key, every pasted clause returns the same fixed two year global non-compete translation and the same two red flags, with no mock label in the result, interface, or exported PDF. Do not act on that output.

The app never asks for governing law, jurisdiction, contract type, signer role, or the definitions section, so enforceability comments have no legal context. Red flags carry no severity, quoted clause text, confidence, or suggested alternative wording, and missing protections elsewhere in the document are never checked. One paste box only: no document upload, clause splitting, chunking, or length limit.

An empty red flag list shows the same shield state before analysis, after a clean analysis, and after a failed model call. The PDF export repeats an empty list as no major red flags detected, with no date, jurisdiction, or mock disclosure, embeds the original confidential clause by default, and has no real pagination beyond one page check.

The app cannot assemble as committed: the server action and page contain escaped template literals, and the root layout, global stylesheet, Tailwind and PostCSS config, TypeScript config for the path alias, lockfile, and tests are missing. The server action has no authentication, rate limit, input length limit, redaction, or privacy warning, sends the raw clause to an external model, and trusts the JSON reply shape without schema validation.

## What exists

- Split pane legalese input and plain English output
- Red flag panel with numbered alerts
- Persistent liability disclaimer banner
- PDF export of translation, flags, and original text
- Server action prompt asking for plain English and red flags as JSON

## Installation

```bash
git clone https://github.com/muhammadrauf786/AI-Legal-Clause-Explainer.git
cd AI-Legal-Clause-Explainer
npm install
npm run dev
```

The documented start will fail until syntax and launch config files are repaired. Do not paste confidential contracts or expose the server action publicly without authentication, rate limits, and redaction.

## Safer build order

1. Repair syntax, root layout, styling config, path alias, lockfile, and tests.
2. Label mock mode on screen and in the PDF, no export as a real report until a real provider answers.
3. Collect jurisdiction, contract type, signer role, and definitions before judging enforceability.
4. Quote the exact clause phrase behind every flag, add severity and suggested pushback wording.
5. Whole document checks for missing protections, with chunking and a stated length limit.
6. Distinct states for not analysed, flags found, none found, and analysis failed.
7. Schema validate the model reply, redact before sending, authenticate and rate limit the action, fix PDF pagination and provenance.

## Testing

Needed coverage: mock labelling, jurisdiction missing behaviour, malformed JSON shapes, empty state separation, PDF pagination with long text, confidential input warning, rate limiting.

## Limitations

- Fixed unlabelled non-compete mock for every clause without a model key
- No jurisdiction, contract type, signer role, or definitions context
- No severity, clause citations, pushback wording, or missing protection checks
- Empty shield state shared by not analysed, clean result, and error
- Broken action and page syntax, missing launch config, no lockfile or tests
- Open unauthenticated server action, raw clause sent externally, no redaction

## Contributing

See CONTRIBUTING.md. Synthetic clauses only.

## License

MIT License. See the `LICENSE` file for details. Copyright holder Muhammad Rauf as stated in that file.

Maintainer: Muhammad Rauf. Related AI automation work: https://muhammadrauf.com/ai-solutions/
