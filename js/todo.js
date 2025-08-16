let todoList = [];

let itemTitle = '';
let itemDate = '';

const itemEl = document.getElementById('todo-item');
const dateEl = document.querySelector('#todo-date');
const btnel = document.querySelector('#add-btn');



itemEl.addEventListener('keyup', function(event){
    const value = event.target.value;
    itemTitle = value
})

dateEl.addEventListener('change', function(e){
    itemDate = e.target.value
})



function addItem(){
    const id = todoList.length + 1;
    todoList.push({
        id,
        itemTitle,
        itemDate
    });
    
    displayItems();

    clearInputs();
}

function completeItem(id) {
    const currentItem = document.querySelector(`#item-${id}`);
    currentItem.classList.add('completed');
}

function removeItem(id) {
    todoList = todoList.filter(todo => todo.id !== id);

    displayItems();
}

function clearInputs(){
    itemEl.value = ''
    itemDate.value = ''
}

function displayItems(){
    let htmlString = '';

    for (const todo of todoList) {
        htmlString += `
            <div class="item" id="item-${todo.id}">
            <h4>${todo.itemTitle}</h4>
            <p>${todo.itemDate}</p>
            <button onClick="completeItem(${todo.id})">complete</button>
            <button onclick="removeItem(${todo.id})">remove</button>
        </div>
        `
    }

    const contentDiv = document.querySelector('#content');
    contentDiv.innerHTML = htmlString
}