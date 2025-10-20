const input = document.getElementById("itemInput");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("list");
const toggleBtn = document.getElementById("toggleBtn");

let showOnlyPending =false;
let items = JSON.parse(localStorage.getItem("todoItems")) || [];

function renderList() {
  list.innerHTML = "";
  const displayItems = showOnlyPending
    ? items.filter(item => !item.done)
    : items;

  displayItems.forEach((item, index) => {
    const li = document.createElement("li");
    li.textContent = item.name;
    if (item.done) li.style.textDecoration = "line-through";
    li.addEventListener("click", () => toggleDone(index));
    list.appendChild(li);
  });
}

function addItem(){
    const name = input.value.trim();
    if(name === "") return;
    items.push({name, done: false});
    input.value = "";
    saveAndRender();
}

function toggleDone(index){
    items[index].done = !items[index].done;
    saveAndRender();
}


function saveAndRender(){
    localStorage.setItem("todoItems", JSON.stringify(items));
    renderList();
}

toggleBtn.addEventListener("click", () => {
    showOnlyPending = !showOnlyPending;
    toggleBtn.textContent = showOnlyPending ? "Show All" : "Show only Pending";
    renderList();
});
addBtn.addEventListener("click", addItem);
input.addEventListener("keypress", e => {
    if(e.key === "Enter")addItem();
});
renderList();