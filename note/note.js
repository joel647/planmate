document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById('add');
  const adNote = document.getElementById("noteList");
  const uploadArea = document.getElementById('uploadArea');
  const noteInput = document.getElementById("noteUpdate");

  // Load all notes from localStorage
  let notes = JSON.parse(localStorage.getItem('notes')) || {};

  // Rebuild note list on page load
  Object.keys(notes).forEach(title => {
    createNoteItem(title);
  });

  // Handle "Add" button click
  btn.addEventListener("click", () => {
    const noteTitle = noteInput.value.trim();
    if (noteTitle === "") {
      alert("Please add a note title.");
      return;
    }

    if (!notes[noteTitle]) {
      notes[noteTitle] = ""; // initialize with empty text
      localStorage.setItem("notes", JSON.stringify(notes));
      createNoteItem(noteTitle);
    } else {
      alert("Note already exists!");
    }

    noteInput.value = "";
  });

  // Creates a clickable <li> and attaches events
  function createNoteItem(title) {
    const li = document.createElement("li");
    li.textContent = title;
    adNote.appendChild(li);

    li.addEventListener("click", () => {
      const savedText = notes[title] || "";

      // Show editor area
      uploadArea.innerHTML = `
        <h4 class="updating" id="updating">${title}</h4>
        <textarea class="textarea" id="textarea" placeholder="Add note here...">${savedText}</textarea>
        <button id="save-changes">SAVE - CHANGES</button>
        <button id="delete-changes">DELETE - NOTE</button>
      `;

      const textarea = document.getElementById("textarea");
      const saveBtn = document.getElementById("save-changes");
      const deleteBtn = document.getElementById("delete-changes");

      // SAVE changes
      saveBtn.addEventListener("click", () => {
        notes[title] = textarea.value;
        localStorage.setItem("notes", JSON.stringify(notes));
        console.log("Saved:", title, textarea.value);
        alert("Note saved!");
      });

      // DELETE note
      deleteBtn.addEventListener("click", () => {
        if (confirm(`Delete note "${title}"?`)) {
          delete notes[title];
          localStorage.setItem("notes", JSON.stringify(notes));
          li.remove();
          // uploadArea.innerHTML = "";
                uploadArea.innerHTML = `
        <h4 class="updating" id="updating">${title}</h4>
        <textarea class="textarea" id="textarea" placeholder="Add note here...">${savedText}</textarea>
        <button id="save-changes">SAVE - CHANGES</button>
        <button id="delete-changes">NOTE HAS BEING DELETED</button>
      `;
          console.log("Deleted:", title);
        }
      });
    });
  }
});
