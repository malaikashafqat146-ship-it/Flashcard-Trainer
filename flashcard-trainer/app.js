// =============================================
// app.js — User Panel (index.html)
// Handles: GET (fetch cards), POST (add card),
// filtering, form validation, card flip
// =============================================

const API_URL = "http://localhost:3000/flashcards";

// Grab DOM elements we'll use often
const cardGrid = document.getElementById("cardGrid");
const loadingMsg = document.getElementById("loadingMsg");
const errorMsg = document.getElementById("errorMsg");
const emptyState = document.getElementById("emptyState");
const addCardForm = document.getElementById("addCardForm");
const formSuccess = document.getElementById("formSuccess");


// =============================================
// 1. FETCH AND DISPLAY CARDS (GET request)
// =============================================

async function loadCards(language = "", category = "") {
  // Show loading, hide error
  loadingMsg.style.display = "block";
  errorMsg.style.display = "none";
  cardGrid.innerHTML = "";
  emptyState.style.display = "none";

  // Build the URL with query params if filters are set
  let url = API_URL;
  const params = [];
  if (language) params.push(`language=${language}`);
  if (category) params.push(`category=${category}`);
  if (params.length > 0) url += "?" + params.join("&");

  try {
    const response = await fetch(url);

    // Check if the server responded successfully
    if (!response.ok) {
      throw new Error("Server returned an error: " + response.status);
    }

    const cards = await response.json();

    loadingMsg.style.display = "none";

    if (cards.length === 0) {
      emptyState.style.display = "block";
      return;
    }

    // Render each card
    cards.forEach(function(card) {
      const cardElement = createCardElement(card);
      cardGrid.appendChild(cardElement);
    });

  } catch (error) {
    // Show error if JSON Server is not running or fetch failed
    loadingMsg.style.display = "none";
    errorMsg.style.display = "block";
    console.error("Failed to fetch cards:", error);
  }
}


// =============================================
// 2. CREATE A SINGLE FLASHCARD ELEMENT
// =============================================

function createCardElement(card) {
  // Decide which CSS class to use for difficulty badge
  let badgeClass = "badge-easy";
  if (card.difficulty === "Medium") badgeClass = "badge-medium";
  if (card.difficulty === "Hard") badgeClass = "badge-hard";

  // Create the outer container
  const flashcard = document.createElement("div");
  flashcard.classList.add("flashcard");

  // Inner HTML for the flip card — front shows the word, back shows translation
  flashcard.innerHTML = `
    <div class="card-inner">
      <div class="card-front">
        <span class="difficulty-badge ${badgeClass}">${card.difficulty}</span>
        <div class="card-word">${card.word}</div>
        <div class="card-lang">${card.language} · ${card.category}</div>
        <div class="card-hint">Click to flip</div>
      </div>
      <div class="card-back">
        <div class="card-translation">${card.translation}</div>
        <div class="card-example">"${card.example}"</div>
      </div>
    </div>
  `;

  // When you click the card, toggle the 'flipped' class (CSS handles the animation)
  flashcard.addEventListener("click", function() {
    flashcard.classList.toggle("flipped");
  });

  return flashcard;
}


// =============================================
// 3. FILTER BUTTON
// =============================================

document.getElementById("applyFilter").addEventListener("click", function() {
  const language = document.getElementById("filterLanguage").value;
  const category = document.getElementById("filterCategory").value;
  loadCards(language, category);
});


// =============================================
// 4. FORM VALIDATION (no alert boxes)
// =============================================

function validateForm() {
  // We check each field and show error messages next to them
  let isValid = true;

  const fields = [
    { id: "word", errorId: "wordError", message: "Please enter a word or phrase." },
    { id: "translation", errorId: "translationError", message: "Please enter the English translation." },
    { id: "language", errorId: "languageError", message: "Please select a language." },
    { id: "category", errorId: "categoryError", message: "Please select a category." },
    { id: "difficulty", errorId: "difficultyError", message: "Please select a difficulty level." },
    { id: "example", errorId: "exampleError", message: "Please enter an example sentence." }
  ];

  // First clear all previous errors
  fields.forEach(function(field) {
    document.getElementById(field.errorId).textContent = "";
    document.getElementById(field.id).classList.remove("input-error");
  });

  // Now check each field
  fields.forEach(function(field) {
    const inputEl = document.getElementById(field.id);
    const value = inputEl.value.trim();

    if (!value) {
      document.getElementById(field.errorId).textContent = field.message;
      inputEl.classList.add("input-error");
      isValid = false;
    }
  });

  return isValid;
}


// =============================================
// 5. ADD FLASHCARD (POST request)
// =============================================

addCardForm.addEventListener("submit", async function(e) {
  // Stop the form from refreshing the page
  e.preventDefault();

  // Run validation — if something is wrong, stop here
  if (!validateForm()) return;

  // Collect the values from the form
  const newCard = {
    word: document.getElementById("word").value.trim(),
    translation: document.getElementById("translation").value.trim(),
    language: document.getElementById("language").value,
    category: document.getElementById("category").value,
    difficulty: document.getElementById("difficulty").value,
    example: document.getElementById("example").value.trim(),
    isActive: true
  };

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"   // Tell the server we are sending JSON
      },
      body: JSON.stringify(newCard)          // Convert our object to a JSON string
    });

    if (!response.ok) {
      throw new Error("Failed to add flashcard.");
    }

    // Clear the form fields
    addCardForm.reset();

    // Show success message briefly
    formSuccess.style.display = "inline";
    setTimeout(function() {
      formSuccess.style.display = "none";
    }, 3000);

    // Reload the card list so the new card shows up
    loadCards();

  } catch (error) {
    console.error("Error adding card:", error);
    alert("Something went wrong. Make sure JSON Server is running.");
  }
});


// =============================================
// 6. RUN ON PAGE LOAD
// =============================================

loadCards();
