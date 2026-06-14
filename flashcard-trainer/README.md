# FlashLingo — Language Flashcard Trainer

**Name:** [Your Name]  
**Roll No:** [Your Roll Number]  
**Course:** Web Technologies SP26 | BSCS 4th Semester

---

## What This Project Does

FlashLingo is a language learning app where users can practice vocabulary flashcards by flipping them to reveal translations. There is also an admin panel where you can manage all cards (add, edit, delete).

---

## How to Install and Run

### Step 1 — Install JSON Server (do this once)
```
npm install -g json-server
```

### Step 2 — Start the backend
Open a terminal in the project folder and run:
```
npx json-server --watch db.json
```
This starts the API at `http://localhost:3000`

### Step 3 — Open the app
Open `index.html` in your browser (just double-click it or use Live Server in VS Code).

---

## Features

### User Panel (index.html)
- Displays all flashcards fetched from JSON Server using GET
- Filter cards by language and/or category
- Click any card to flip it and see the English translation + example sentence
- Add a new flashcard using the form (POST request)
- Form has inline validation — no alert boxes, errors show under each field
- Loading and error states shown when fetching cards

### Admin Panel (admin.html)
- Shows all flashcards in a table (including any hidden ones)
- Edit any card — loads data into a form and saves with PUT
- Delete any card with a confirmation dialog (DELETE)
- Shows 4 summary statistics: total cards, number of languages, easy card count, hard card count
- Clearly marked as admin with a different navbar color (purple)

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Markup | HTML5 |
| Styling | Custom CSS |
| JavaScript | Plain JS (no frameworks) |
| Backend | JSON Server |
| Data | JSON via fetch + async/await |

---

## Project Structure

```
flashcard-trainer/
│
├── index.html     → User-facing practice page
├── admin.html     → Admin panel (CRUD)
├── style.css      → All styling
├── app.js         → User panel logic
├── admin.js       → Admin panel logic
├── db.json        → JSON Server data file
└── README.md      → This file
```

---

## Screenshots

_(Add screenshots of index.html and admin.html here before submitting)_
