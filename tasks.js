const textTask = document.querySelector(".textTask")
const btnAdd = document.querySelector(".btnAdd")
const ListTask = document.querySelector(".ListTask")
const findTask= document.querySelector(".findTask")

function add(){
    const li = document.createElement("li")
    const text = document.createElement("span")
    const deleteBtn = deleteTask(li)
    const editBtn = editTask(li)

    text.addEventListener("click",()=>{
        const completed = text.classList.toggle("completed")
        if(completed){
            editBtn.classList.add("disabled")
            deleteBtn.classList.add("disabled")
        }else{
            editBtn.classList.remove("disabled")
            deleteBtn.classList.remove("disabled")
    }
    })
    
    const valueText = textTask.value                                                
    if(valueText === "" && valueText.trim() === ""){
        return alert("ingresa un texto")
    }                                                                                                                                    
    li.append(text)
    li.append(deleteBtn)
    li.append(editBtn)
    ListTask.appendChild(li)

    text.textContent = valueText
   
    textTask.value=""
    textTask.focus();
}

function deleteTask(item){
    const deleTask = document.createElement("span")
    deleTask.textContent = " "+ "🗑";
    deleTask.addEventListener("click",()=>{
        if(confirm("deseas eliminar la tarea")){
            item.remove()
        }
    }) 
    return deleTask
}
function editTask(item){
    const ediTask = document.createElement("span")
    ediTask.textContent = " "+ "📝";
    ediTask.addEventListener("click", ()=>{
        const nuevo = prompt("edita tareas",item.firstChild.textContent)
        if(nuevo == "") return
        item.firstChild.textContent = nuevo
    })
    return ediTask
}

function findTasks(){
    const minsculaWord = findTask.value.toLowerCase();
    const listaUnique=document.querySelectorAll("li")
    listaUnique.forEach(e=>{
        const elemntWord=e.firstChild.textContent.toLowerCase()
        if(elemntWord.includes(minsculaWord)){
            e.style.display="list-item"
        }else{
            e.style.display="none"
        }
    })
}


btnAdd.addEventListener("click",add)
textTask.addEventListener("keydown",(e)=>{
    if(e.key=="Enter"){
        add()
    }
})

findTask.addEventListener("keyup",()=>{
    findTasks()
})