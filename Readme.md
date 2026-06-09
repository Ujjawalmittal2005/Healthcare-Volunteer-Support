
# Healthcare Support Hub — Prototype

A minimal static prototype demonstrating a simple patient support / volunteer registration form with a smart summary and role-based auto-response idea.

## Features
- Support / Volunteer form (name, age, email, role, message)
- Smart summary for support team review
- Role-aware auto-response idea (Patient Support, Volunteer, General Contact)
- FAQ suggestion button (chatbot concept)

## Files
- `index.html` — main UI
- `styles.css` — basic styling
- `script.js` — client behavior and auto-response logic
- `Readme.md` — this file

## Run locally
1. Open a terminal in the project folder.
2. Start a simple HTTP server (Python 3):

```powershell
python -m http.server 8000
```

3. Open your browser at: http://localhost:8000/index.html

Alternatively use the VS Code Live Server extension to serve the folder.

## Quick test
1. Fill the form, choose a `Role`, and submit.
2. The page displays a concise summary and a role-specific auto-response idea for the support team.

## Notes
- This is a static prototype for concept/demo purposes only. Integrate with a backend and email/SMS provider to send real auto-responses.

## Contact
For questions or improvements, edit the files in this folder and re-run the local server.

