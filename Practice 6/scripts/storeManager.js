function saveNote(note) {
  let notes = readNotes();
  notes.push(note);
  localStorage.setItem("notes", JSON.stringify(notes));
}

function readNotes() {
  let data = localStorage.getItem("notes");
  if (!data) {
    return [];
  } else {
    return JSON.parse(data);
  }
}

function deleteNote(index) {
  let notes = readNotes();
  notes.splice(index, 1);
  localStorage.setItem("notes", JSON.stringify(notes));
}
