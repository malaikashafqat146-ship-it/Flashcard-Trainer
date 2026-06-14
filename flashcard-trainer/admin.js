// =============================================
// admin.js — Admin Panel (admin.html)
// Handles: GET all cards, PUT (edit), DELETE,
// and stats display
// =============================================

const API_URL = "http://localhost:3000/flashcards";

// DOM elements
const adminTableBody = document.getElementById("adminTableBody");
const loadingMsg = document.getElementById("loadingMsg");
const errorMsg = document.getElementById("errorMsg");
const emptyState = document.getElementById("emptyState");
const editSection = document.getElementById("editSection");
const editForm = document.getElementById("editForm");
const editSuccess = document.getElementById("editSuccess");


// =============================================
// 1. FETCH ALL CARDS AND RENDER TABLE (GET)
// =============================================

async function loadAllCards() {
  loadingMsg.style.display = "block";
  errorMsg.style.display = "none";
  adminTableBody.innerHTML = "";
  emptyState.style.display = "none";

  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error("Server error: " + response.status);
    }

    const cards = await response.json();
    loadingMsg.style.display = "none";

    if (cards.length === 0) {
      emptyState.style.display = "block";
      return;
    }

    // Update the statistics
    updateStats(cards);

    // Build a table row for each card
    cards.forEach(function(card) {
      const row = createTableRow(card);
      adminTableBody.appendChild(row);
    });

  } catch (error) {
    loadingMsg.style.display = "none";
    errorMsg.style.display = "block";
    console.error("Failed to fetch cards:", error);
  }
}


// =============================================
// 2. CREATE ONE TABLE ROW
// =============================================

function createTableRow(card) {
  const tr = document.createElement("tr");

  tr.innerHTML = `
    <td><strong>${card.word}</strong></td>
    <td>${card.translation}</td>
    <td>${card.language}</td>
    <td>${card.category}</td>
    <td>${card.difficulty}</td>
    <td>
      <button class="btn-edit" data-id="${card.id}">Edit</button>
      <button class="btn-delete" data-id="${card.id}">Delete</button>
    </td>
  `;

  // Edit button — load this card's data into the edit form
  tr.querySelector(".btn-edit").addEventListener("click", function() {
    openEditForm(card);
  });

  // Delete button — ask for confirmation then send DELETE request
  tr.querySelector(".btn-delete").addEventListener("click", function() {
    deleteCard(card.id, card.word);
  });

  return tr;
}


// =============================================
// 3. OPEN EDIT FORM (load card data into it)
// =============================================

function openEditForm(card) {
  // Scroll to the form
  editSection.style.display = "block";
  editSection.scrollIntoView({ behavior: "smooth" });

  // Fill in all the fields with the current card's data
  document.getElementById("editId").value = card.id;
  document.getElementById("editWord").value = card.word;
  document.getElementById("editTranslation").value = card.translation;
  document.getElementById("editLanguage").value = card.language;
  document.getElementById("editCategory").value = card.category;
  document.getElementById("editDifficulty").value = card.difficulty;
  document.getElementById("editExample").value = card.example;

  // Hide the success message if it was showing from before
  editSuccess.style.display = "none";
}


// =============================================
// 4. CANCEL EDIT — just hide the form
// =============================================

document.getElementById("cancelEdit").addEventListener("click", function() {
  editSection.style.display = "none";
  editForm.reset();
});


// =============================================
// 5. SAVE EDIT (PUT request)
// =============================================

editForm.addEventListener("submit", async function(e) {
  e.preventDefault();

  // Basic validation for edit form
  const word = document.getElementById("editWord").value.trim();
  const translation = document.getElementById("editTranslation").value.trim();

  if (!word) {
    document.getElementById("editWordError").textContent = "Word cannot be empty.";
    return;
  }
  if (!translation) {
    document.getElementById("editTranslationError").textContent = "Translation cannot be empty.";
    return;
  }

  // Clear any previous errors
  document.getElementById("editWordError").textContent = "";
  document.getElementById("editTranslationError").textContent = "";

  const id = document.getElementById("editId").value;

  // Build the updated card object
  const updatedCard = {
    word: word,
    translation: translation,
    language: document.getElementById("editLanguage").value,
    category: document.getElementById("editCategory").value,
    difficulty: document.getElementById("editDifficulty").value,
    example: document.getElementById("editExample").value.trim(),
    isActive: true
  };

  try {
    // PUT replaces the whole resource at that ID
    const response = await fetch(API_URL + "/" + id, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(updatedCard)
    });

    if (!response.ok) {
      throw new Error("Failed to update card.");
    }

    // Show success, hide form after 1.5 seconds
    editSuccess.style.display = "inline";
    setTimeout(function() {
      editSection.style.display = "none";
      editSuccess.style.display = "none";
    }, 1500);

    // Reload the table to show the updated data
    loadAllCards();

  } catch (error) {
    console.error("Error updating card:", error);
    alert("Something went wrong while saving. Check if JSON Server is running.");
  }
});


// =============================================
// 6. DELETE A CARD (DELETE request)
// =============================================

async function deleteCard(id, word) {
  // Show a confirmation dialog before deleting
  const confirmed = confirm(`Are you sure you want to delete the card: "${word}"?`);
  if (!confirmed) return;

  try {
    const response = await fetch(API_URL + "/" + id, {
      method: "DELETE"
    });

    if (!response.ok) {
      throw new Error("Failed to delete card.");
    }

    // Reload the table after deletion
    loadAllCards();

  } catch (error) {
    console.error("Error deleting card:", error);
    alert("Could not delete the card. Make sure JSON Server is running.");
  }
}


// =============================================
// 7. STATS — calculate and display numbers
// =============================================

function updateStats(cards) {
  // Total number of cards
  document.getElementById("totalCount").textContent = cards.length;

  // Number of unique languages
  const uniqueLanguages = new Set(cards.map(function(c) { return c.language; }));
  document.getElementById("languageCount").textContent = uniqueLanguages.size;

  // Count easy cards
  const easyCards = cards.filter(function(c) { return c.difficulty === "Easy"; });
  document.getElementById("easyCount").textContent = easyCards.length;

  // Count hard cards
  const hardCards = cards.filter(function(c) { return c.difficulty === "Hard"; });
  document.getElementById("hardCount").textContent = hardCards.length;
}


// =============================================
// 8. RUN ON PAGE LOAD
// =============================================

loadAllCards();
