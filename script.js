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

addNoteBtn.addEventListener('click' , function(){
    const text = noteInput.ariaValueMax.trim();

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