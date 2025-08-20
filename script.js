let task = document.querySelector(".task");
let add = document.querySelector(".add");
let di = document.querySelector(".display");
let delet = document.querySelector(".del");
let quit = document.querySelector(".quit");
let display = document.querySelector(".tasks");
let para = document.querySelector(".list");

let arr = [];
let found = false;

// Add task to array
add.addEventListener("click", () => {
  if (task.value.trim() !== "") {
    arr.push(task.value.trim());
    task.value = "";
    found = false; // Allow display to refresh
  }
});

// Display tasks
di.addEventListener("click", () => {
  if (!found) {
    para.innerHTML = ""; // Clear old list before displaying
    for (let i = 0; i < arr.length; i++) {
      let li = document.createElement("li");
      li.innerText = arr[i];
      para.appendChild(li);
    }
    found = true;
  }
});

let deleteMode = false;

// Activate delete mode
delet.addEventListener("click", () => {
  deleteMode = true;
  alert("Click a list item to delete it");
});

// Handle list item click
para.addEventListener("click", (event) => {
  if (event.target.tagName === "LI" && deleteMode) {
    const text = event.target.innerText;

    for (let i = 0; i < arr.length; i++) {
      if (arr[i] === text) {
        arr.splice(i, 1);        // Remove from array
        event.target.remove();   // Remove from DOM
        break;
      }
    }

    console.log("Updated array:", arr);
    deleteMode = false;
  }
});

// Quit button functionality (optional)
quit.addEventListener("click", () => {
  alert("Goodbye!");
});