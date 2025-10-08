const noteForm = document.getElementById("noteForm");
const noteTitle = document.getElementById("noteTitle");
const noteContent = document.getElementById("noteContent");
const notesContainer = document.getElementById("notesContainer");

function Note(title, content) {
  this.title = title;
  this.content = content;
}

function addNote(event) {
  event.preventDefault();
  const title = noteTitle.value.trim();
  const content = noteContent.value.trim();

  if (title === "" || content === "") return;

  const newNote = new Note(title, content);
  saveNote(newNote);

  noteTitle.value = "";
  noteContent.value = "";

  displayNotes();
}

function displayNotes() {
  notesContainer.innerHTML = "";
  const notes = readNotes();

  notes.forEach((note, index) => {
    const div = document.createElement("div");
    div.classList.add("note");
    div.innerHTML = `
      <h3>${note.title}</h3>
      <p>${note.content}</p>
      <button class="delete-btn" onclick="removeNote(${index})">Delete</button>
    `;
    notesContainer.appendChild(div);
  });
}

function removeNote(index) {
  deleteNote(index);
  displayNotes();
}

function init() {
  noteForm.addEventListener("submit", addNote);
  displayNotes();
}

window.onload = init;
