const todoForm = document.querySelector("#todo-form")
const todoInput = document.querySelector("#todo-input")
const todoList = document.querySelector("#todo-list")
const formBtn = document.querySelector("#form-btn")
const taskCount = document.querySelector("#task-count")
const completeCount = document.querySelector("#complete-count")
const cancelEdit = document.querySelector("#cancel-edit")


let todos = [
    {
        id: Date.now() + 1,
        text: "Go to gym",
        isCompleted: true
    }, {
        id: Date.now() + 2,
        text: "Revision Web dev",
        isCompleted: false
    }, {
        id: Date.now() + 3,
        text: "Take Class",
        isCompleted: false
    }
]

let editTodoId = null // flag


todoForm.addEventListener("submit", (e) => {
    e.preventDefault()
    const todoValue = todoInput.value.trim();
    // todos.push(todoValue); // this for saving
    // console.log("adar wala :" , todos);


    // agar todo is value empty hai means "" then we do !" -> ture and ! is logical not operator
    if (!todoValue) {
        return;
    }


    if (editTodoId) {
        //editing

        todos = todos.map((todo) => {
            if (todo.id === Number(editTodoId)) {
                return {
                    ...todo,
                    text: todoValue
                }
            }

            return todo;
        })
        // Find only the specific li
        let li = document.querySelector(
            `li[data-id="${editTodoId}"]`
        );

        // Update only its paragraph
        li.querySelector("p").textContent = todoValue;

        editTodoId = null;
        formBtn.textContent = "Add";
        cancelEdit.classList = "invisible"


    } else {
        //adding
        let newTodo = {
            id: Date.now(),
            text: todoValue,
            isCompleted: false
        }

        addTodo(newTodo)
    }

    todoInput.value = ""
    // renderTodo(); // jab koi naya todo add hoga first updated todos render ho jayenge
})


function renderTodo() {
    //todoList.innerHTML = "";
    //or
    //todoList.textContent = "";
    todos.forEach(function (todo) {
        addTodo(todo)
    })

    taskCount.textContent = `TASKS (${todos.length})`
    completeCount.textContent = `COMPLETED : ${todos.filter(todo => todo.isCompleted).length}`
}

renderTodo() // jab first time file excecute hogi tab existing todos render ho jayenge

function addTodo(todo) {
    const li = document.createElement("li")
    // li.textContent = todo.text;
    li.dataset.id = todo.id;
    li.className = "flex gap-2 border border-slate-300 p-4 rounded-xl"
    li.innerHTML = `<input data-action ="toggle" data-id=${todo.id} ${todo.isCompleted === true ? 'checked' : ""} type="checkbox">
                    <p class="flex-1 ${todo.isCompleted ? "line-through text-red-400" : ""}">${todo.text}</p>
                    <div class="flex gap-2">
                        <button data-action ="edit" data-id = ${todo.id} class="text-yellow-300">Edit</button>
                        <button data-action = "delete" data-id=${todo.id}  class="text-red-500">Delete</button>
                    </div>
                    `

    todoList.append(li) // ul -> li
}


//event delegation

todoList.addEventListener('click', (e) => {
    let li = e.target.closest("li");

    let btn = e.target.closest('button');
    let action = btn?.dataset.action;
    let id = li?.dataset?.id //? -> optional chaning
    let checkbox = e.target.closest('input[type="checkbox"]') //css selector to select only checkbox input element


    if (action == "edit") {
        startEdit(id);
    }

    if (action == "delete") {
        console.log("Deleting...");
        deleteTodo(e, id);

    }

    if (checkbox) {
        todos = todos.map((todo) => {
            if (todo.id === Number(id)) {
                return {
                    ...todo,
                    isCompleted: !todo.isCompleted
                }
            }

            return todo;
        })
        console.log(todos);
        let p = li.querySelector("p");
        p.classList.toggle("line-through");
        p.classList.toggle("text-red-400");
        completeCount.textContent = `COMPLETED : ${todos.filter(todo => todo.isCompleted).length}`
    }
    taskCount.textContent = `TASKS (${todos.length})`

})

function deleteTodo(e, id) {
    e.target.closest("li").remove();

    todos = todos.filter((todo) => {
        if (todo.id !== Number(id)) {
            return todo;
        }
    })
    console.log(todos);
}

function startEdit(id) {

    editTodoId = id;

    let currentTodo = todos.find((todo) => {
        if (todo.id === Number(id)) {
            return todo
        }
    })

    todoInput.value = currentTodo.text;
    formBtn.textContent = "Update";
    cancelEdit.classList = "text-xs underline text-orange-300 visible"

}

cancelEdit.addEventListener("click", () => {
    editTodoId = null;
    todoInput.value = "";
    formBtn.textContent = "ADD"
    cancelEdit.classList.add("hidden");
})