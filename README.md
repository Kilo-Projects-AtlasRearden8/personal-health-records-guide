# Personal Health Records Guide

A beginner-friendly manual for organizing your own medical records,
immunizations, and lab results. Local-first, education only, no medical
advice. Printable log sheets included. By Asdale Dynamics, LLC.

## What this is

This guide helps anyone keep track of their health paperwork in one place.
It is written for beginners who are tired of hunting through paper boxes and
juggling patient-portal logins. Everything works on a computer you already
own. Nothing here is medical advice — always review decisions with your
doctor or care team.

## Contents

- `docs/organizing-medical-records.md` — the full beginner manual
- `docs/immunization-tracker.md` — tracking vaccines and shot records
- `docs/lab-results-guide.md` — filing and tracking lab reports
- `site/` — static HTML site with printable log sheets
- `LICENSE` — MIT License, Copyright (c) 2026 Asdale Dynamics, LLC

## Usage

Open the guides in any Markdown reader, or view the static site in your
browser:

```bash
# View the docs folder
ls docs/

# Read the main manual
cat docs/organizing-medical-records.md

# Open the printable log sheets in your browser
open site/print-logs.html
```

If `open` is not available on your system, double-click
`site/print-logs.html` in your file explorer, or run:

```bash
# Python (macOS/Linux/Windows with Python installed)
python3 -m http.server --directory site 8000
```

Then visit `http://localhost:8000/print-logs.html`.

Print the log sheets on standard letter paper and fill them in by hand at
appointments, or type into them before printing.

### Run the tests

```bash
npm test
```

## License

MIT License. Copyright (c) 2026 Asdale Dynamics, LLC.

Credit: Asdale Dynamics, LLC — beginner-friendly AI education, books and
guides, and practical tools.
