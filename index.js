let todos=[
    // {
    // name: "Practice JS",
    // completed: false,
    // },
    // {
    // name: "sleep",
    // completed: true,
    // }
]
let input=document.getElementById("input")
function takeAction(){
    addToDo()
}
function addToDo(){
    let obj={name:input.value,completed:false,id: Date.now()}
    todos.push(obj);
    renderTodos();
}
function deleteToDo(id){
    for (let i=0;i<todos.length;i++){
        let todo=todos[i]
        if (todo.id==id){
            todos.splice(i,1)
            break
        }
    }
    renderTodos()
}
function renderTodos(){
    const box=document.getElementById("box")
    box.innerHTML=""
    for (let todo of todos){
    let li=document.createElement("li")
    li.innerHTML=
    `
    <span>${todo.name}</span>
    <button>${todo.completed ? "✅": "⏳"}</button>
    <button onclick="deleteToDo(${todo.id})">Delete</button>
    `
    box.appendChild(li)
}
}
