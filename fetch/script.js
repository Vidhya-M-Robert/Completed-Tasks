const usersDiv = document.getElementById("users");
const shuffleBtn = document.getElementById("shuffleBtn");

async function fetchUsers(){
  try {
    const response = await fetch("https://randomuser.me/api/?results=5");
    const data = await response.json();
    const users = data.results;
    displayUsers(users);
  } catch (error) {
    usersDiv.innerHTML = "Failed to fetch users.";
  }
}
function displayUsers(users) {
  usersDiv.innerHTML = ""; // clear old users

  users.forEach(user => {
    const div = document.createElement("div");
    const img = document.createElement("img");
    const name = document.createElement("p");
    const email = document.createElement("p");

    img.src = user.picture.medium;
    name.textContent = `${user.name.first} ${user.name.last}`;
    email.textContent = user.email;

    div.appendChild(img);
    div.appendChild(name);
    div.appendChild(email);
    div.style.marginBottom = "10px";

    usersDiv.appendChild(div);
  });
}
shuffleBtn.addEventListener("click", fetchUsers);
fetchUsers();