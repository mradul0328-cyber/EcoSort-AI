# EcoSort AI — Updated v3

A responsive educational frontend built with HTML, CSS and vanilla JavaScript. This release updates the supplied EcoSort AI v2 project in place; it retains the existing pages, visual design, classifier, guides, quiz, charts, achievements, language switch and other features.

## Run on Windows / Chrome
1. Extract `EcoSort-AI-Updated-v3.zip`.
2. Open the extracted `EcoSort-AI` folder.
3. Double-click `index.html` (or right-click and choose **Open with → Google Chrome**).
4. The core app runs locally. An internet connection is used for Google Fonts and the Chart.js CDN; without it, the app's core screens and progress features remain available, but charts may not render.

## Features retained
- Overview dashboard, waste categories, smart classifier and disposal guide.
- My Impact dashboard, progress charts, activity history, ranks and achievement badges.
- Eco Challenge quiz with randomised questions, difficulty selection and local scoring.
- Reuse and compost information.
- Autocomplete, popular lookups, recent search history and photo-preview/guided classification.
- Eco Points and English/Hindi language toggle.

## Complete progress reset (v3)
On **My Impact**, choose **Reset all points**. A confirmation dialog explains what will be erased.
- **Cancel** closes the dialog without changing stored or displayed data.
- **Yes, Reset Everything** resets the saved progress object to first-run defaults, clears recent search history, resets the in-memory quiz session and immediately rerenders dashboard statistics, achievements, charts and activity.
- The selected language (`ecosort-language`) is preserved. The app's static educational content and interface preferences are not cleared.
- The progress reset persists across page refreshes and browser restarts because the reset defaults are written to localStorage.

The project uses these browser storage keys:
- `ecosort-ai-state-v1` — points, explored items, quiz attempts, best score and activity.
- `ecosort-search-history-v1` — recent classifier searches.
- `ecosort-language` — selected language; intentionally preserved by reset.

## Important transparency
The classifier is a local educational keyword database, not a trained AI model. The camera flow previews a photo and asks the user to confirm/describe the item; it does not automatically recognise objects. Waste stream colours and accepted materials vary by municipality; follow current local instructions.

All progress and search history are stored locally in the current browser profile. Clearing Chrome site data manually will also clear this local progress.
