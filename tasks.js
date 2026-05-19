const textTask = document.querySelector(".textTask")
const btnAdd = document.querySelector(".btnAdd")
const ListTask = document.querySelector(".ListTask")
const findTask= document.querySelector(".findTask")
let tasks = []
                                              

function createTask(item){
    const li = document.createElement("li")
    const text = document.createElement("span")

    text.textContent = item

    const deleteBtn = deleteTask(li, item)
    const editBtn = editTask(text, item)

    li.append(text)
    li.append(deleteBtn)
    li.append(editBtn)
    ListTask.appendChild(li)

    completar(text, editBtn, deleteBtn)
}

function add(){
    const valueText = textTask.value  

    if(valueText.trim() === ""){
        return alert("ingresa un texto")
    }

    createTask(valueText)

    tasks.push(valueText)
    localStorage.setItem("tasks", JSON.stringify(tasks))

    textTask.value=""
    textTask.focus()
}

function deleteTask(li, item){
    const deleTask = document.createElement("span")
    deleTask.textContent = " 🗑";

    deleTask.addEventListener("click", (e) => {
        // e.stopPropagation()

        if(confirm("¿Deseas eliminar la tarea?")){
            li.remove()

            tasks = tasks.filter(t => t !== item)
            localStorage.setItem("tasks", JSON.stringify(tasks))
        }
    })

    return deleTask
}

function editTask(text, oldIndex){
    const ediTask = document.createElement("span")
    ediTask.textContent = " 📝";

    ediTask.addEventListener("click", (e) => {
        // e.stopPropagation()

        const nuevo = prompt("Edita tarea", text.textContent)

        if(nuevo === null) return
        if(nuevo.trim() === "") return

        text.textContent = nuevo

        const index = tasks.indexOf(oldIndex)
        if(index !== -1){
            tasks[index] = nuevo
            localStorage.setItem("tasks", JSON.stringify(tasks))
        }
    })

    return ediTask
}

function findTasks(){
    const minsculaWord = findTask.value.toLowerCase();
    const listaUnique = document.querySelectorAll("li");

    listaUnique.forEach(li=>{
        const text = li.children[0].textContent.toLowerCase();

        if(text.includes(minsculaWord)){
            li.style.display = "list-item";
        }else{
            li.style.display = "none";
        }
    });
}
function completar(text, editBtn, deleteBtn){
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

window.addEventListener("DOMContentLoaded", ()=>{
    const saved = JSON.parse(localStorage.getItem("tasks")) || []
    saved.forEach(task => createTask(task))
    tasks = saved
})