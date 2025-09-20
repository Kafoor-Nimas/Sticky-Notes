const containerElement=document.getElementById("container");
const btnAdd=document.getElementsByClassName("btn-add")[0];

function getAppStorage(){
    return JSON.parse(localStorage.getItem('joes-app')||"[]");
}

getAppStorage().forEach(element => {
    const textElement=craeteTextElement(element.id,element.content);
    containerElement.insertBefore(textElement,btnAdd);
    
});

function craeteTextElement(id,content){
    const textElement=document.createElement('textarea');
    textElement.classList.add('sticky');
    textElement.value=content;
    textElement.placeholder='Enter Your Notes';

    textElement.addEventListener("change",()=>{
        updateNote(id,textElement.value)
    });

    textElement.addEventListener("dblclick",()=>{
        const check=confirm("Are you sure to delete ?");
        if(check){
            deleteNotes(id,textElement);
        }
    })

    return textElement;

}
// Add new sticky note
function addSticky(){
    const notes=getAppStorage();
    const noteObject={
        id:Math.floor(Math.random()*100000),
        content:""
    }
  const textElement=craeteTextElement(noteObject.id,noteObject.content);
  containerElement.insertBefore(textElement,btnAdd);
  notes.push(noteObject); 
  saveNotes(notes);
}

btnAdd.addEventListener('click',()=>addSticky());

function saveNotes(notes){
    localStorage.setItem("joes-app",JSON.stringify(notes));

}

// Update sticky note
function updateNote(id,content){
    const notes=getAppStorage();
    const updateElement=notes.filter((notes)=>notes.id==id)[0];
    updateElement.content=content;
    saveNotes(notes);

}

function deleteNotes(id,textElement){
    const notes=getAppStorage().filter((notes)=>notes.id!=id);
    saveNotes(notes);
    containerElement.removeChild(textElement);


}



