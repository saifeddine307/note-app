const openModalBtn = document.getElementById('openModalBtn');

const noteModal = document.getElementById('noteModal');

const addNoteBtn =  document.getElementById('addNoteBtn');
const closeModalBtn = document.getElementById('closeModalBtn');

const noteInput = document.getElementById('noteInput');
const notesGrid = document.getElementById('notesGrid');

openModalBtn.addEventListener('click' , function() {
    noteModal.classList.remove('hidden');
    noteModal.classList.add('modal-overlay');
})