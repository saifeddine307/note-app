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

closeModalBtn.addEventListener('click' , function(){
    closeModal();
});

addNoteBtn.addEventListener('click' , function() {
    const text = noteInput.value.trim();

    if(text !== ""){
        creatNoteCard(text);
        closeModel();
    }else{
        alert("please write your note !! ");
    }
});

function closeModal(){
    noteModal.classList.add('hidden');
    noteModal.classList.remove('modal-overlay');
    noteInput.value = "";
}

function createNoteCard(text){
    const noteCard = document.createElement('div');
    noteCard.classList.add('note-card');

    const noteText =  document.createElement('p');
    noteText.classList.add('note-text');
    noteText.textContent = text ; 

    const noteData = document.createElement('span');
    noteData.classList.add('note-data');

    const currentData = new Date().tolocalDateString('en-GB' , {
        day: 'numeric' ,
        month: 'short',
        year: 'numeric',
    });

    noteData.textContent = currentData ;

    noteCard.appendChild(noteText);
    noteCard.appendChild(noteData);

    notesGrid.appendChild(noteCard);
}