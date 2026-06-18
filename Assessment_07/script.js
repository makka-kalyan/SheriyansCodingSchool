const taskTitle = document.getElementById("taskTitle");
const taskCategory = document.getElementById("taskCategory");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskContainer = document.getElementById("taskContainer");

let id = 1;

addTaskBtn.addEventListener("click", createTask);

function createTask() {
  if (taskTitle.value.trim() === "") {
    return;
  }

  const taskCard = document.createElement("div");

  taskCard.classList.add("task");

  // Custom Attributes

  taskCard.setAttribute("data-id", id);
  taskCard.setAttribute("data-status", "pending");
  taskCard.setAttribute("data-category", taskCategory.value);

  const title = document.createElement("h3");

  const textNode = document.createTextNode(taskTitle.value);

  title.appendChild(textNode);

  const category = document.createElement("p");

  category.textContent = `Category : ${taskCategory.value}`;

  const editBtn = document.createElement("button");

  editBtn.textContent = "Edit";

  const completeBtn = document.createElement("button");

  completeBtn.textContent = "Complete";

  const deleteBtn = document.createElement("button");

  deleteBtn.textContent = "Delete";

  taskCard.append(title, category, editBtn, completeBtn, deleteBtn);

  // append()

  taskContainer.append(taskCard);

  taskTitle.value = "";
  id++;
}

taskContainer.addEventListener("click", (e) => {
  const card = e.target.closest(".task");

  if (!card) return;

  // Delete
  if (e.target.textContent === "Delete") {
    // remove()

    card.remove();
  }

  // Complete

  if (e.target.textContent === "Complete") {
    card.classList.toggle("completed");

    card.dataset.status =
      card.dataset.status === "completed" ? "pending" : "completed";
  }

  // Edit

  if (e.target.textContent === "Edit") {
    const heading = card.querySelector("h3");

    const updated = prompt("Edit Task", heading.textContent);

    if (updated) {
      const newHeading = document.createElement("h3");

      newHeading.textContent = updated;

      // replaceWith()

      heading.replaceWith(newHeading);
    }
  }
});

const demoInput = document.getElementById("demoInput");

document.getElementById("checkDifference").addEventListener("click", () => {
  console.log("Property:", demoInput.value);

  console.log("Attribute:", demoInput.getAttribute("value"));
});

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {
  const html = document.documentElement;

  const current = html.dataset.theme;

  const next = current === "light" ? "dark" : "light";

  html.setAttribute("data-theme", next);
});

function attributeMethodsDemo() {
  const box = document.createElement("div");

  box.setAttribute("data-demo", "hello");

  console.log(box.getAttribute("data-demo"));

  console.log(box.hasAttribute("data-demo"));

  box.removeAttribute("data-demo");
}

attributeMethodsDemo();

// prepend()

const heading = document.createElement("h2");

heading.textContent = "Task List";

taskContainer.prepend(heading);

// before()

const note = document.createElement("p");

note.textContent = "Manage tasks below";

taskContainer.before(note);

// after()

const footer = document.createElement("p");

footer.textContent = "End of Tasks";

taskContainer.after(footer);

document.getElementById("childBtn").addEventListener("click", () => {
  console.log("Child");
});

document.getElementById("parent").addEventListener("click", () => {
  console.log("Parent");
});

document.getElementById("grandparent").addEventListener("click", () => {
  console.log("GrandParent");
});

document.getElementById("grandparent").addEventListener(
  "click",
  () => {
    console.log("GrandParent Capture");
  },
  true,
);

document.getElementById("parent").addEventListener(
  "click",
  () => {
    console.log("Parent Capture");
  },
  true,
);

document.getElementById("childBtn").addEventListener(
  "click",
  () => {
    console.log("Child Capture");
  },
  true,
);
