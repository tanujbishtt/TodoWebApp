import { auth, db } from "./firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";
import {
  collection,
  addDoc,
  deleteDoc,
  doc,
  query,
  orderBy,
  onSnapshot,
  updateDoc,
} from "firebase/firestore";

const tasksTab = document.getElementById("tasks-tab");
const calendarTab = document.getElementById("calendar-tab");
const tasksContent = document.getElementById("tasks-content");
const calendarContent = document.getElementById("calendar-content");
const sidebar = document.getElementById("sidebar");
const menuBtn = document.getElementById("menu-button");
const taskList = document.getElementById("task-list");
const showFormBtn = document.getElementById("show-add-task-form-btn");
const formContainer = document.getElementById("add-task-form-container");
const titleInput = document.getElementById("new-task-title");
const descInput = document.getElementById("new-task-desc");
const saveTaskBtn = document.getElementById("save-task-btn");
const cancelTaskBtn = document.getElementById("cancel-add-task-btn");
const navname = document.getElementById("nav-name") || { innerText: "" };
const logoutBtn = document.getElementById("logout-btn");
let editingTaskId = null;

// AUTH GUARD
onAuthStateChanged(auth, (user) => {
  if (!user) {
    window.location.href = "index.html";
    return;
  }
  listenToTasks(user.uid);
  navname.innerText = user.email;
});

function listenToTasks(userId) {
  const q = query(
    collection(db, "users", userId, "tasks"),
    orderBy("createdAt", "desc")
  );

  function formatTimestamp(value) {
    if (!value) return "—";
    const date = value.toDate ? value.toDate() : value;
    try {
      return new Intl.DateTimeFormat("en-US", {
        year: "numeric",
        month: "short",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
      }).format(date);
    } catch (e) {
      return "—";
    }
  }

  onSnapshot(q, (snapshot) => {
    taskList.innerHTML = "";

    snapshot.forEach((docSnap) => {
      const task = docSnap.data();
      const createdAtText = formatTimestamp(task.createdAt);
      const updatedAtText = formatTimestamp(task.updatedAt || task.createdAt);
      const isDone = !!task.completed;

      const li = document.createElement("li");
      li.className =
        "bg-white p-4 rounded-lg shadow flex flex-col gap-3";

      li.innerHTML = `
        <div class="flex items-center justify-between gap-3">
          <div class="flex items-start gap-3">
            <button class="toggle-btn text-gray-500 hover:text-gray-700 transition-transform rotate-0" title="Show details">
              <svg class="h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
              </svg>
            </button>
            <div class="flex flex-col gap-1">
              <span class="task-title font-medium text-gray-900">${task.title}</span>
              <span class="text-sm text-gray-500">${createdAtText}</span>
            </div>
          </div>
          <div class="flex items-center gap-3">
            <button class="edit-btn text-indigo-600 hover:text-indigo-700" title="Edit">
              <svg class="h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" d="M16.862 4.487l1.94 1.94c.44.44.44 1.154 0 1.595l-8.93 8.93a2.25 2.25 0 01-.95.566l-3.243.97a.375.375 0 01-.463-.463l.97-3.244c.1-.332.28-.637.53-.888l8.93-8.93a1.125 1.125 0 011.595 0z" />
                <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 10.5v6.375A2.625 2.625 0 0116.875 19.5h-9.75A2.625 2.625 0 014.5 16.875v-9.75A2.625 2.625 0 017.125 4.5H13.5" />
              </svg>
            </button>
            <button class="delete-btn text-red-500 hover:text-red-700" title="Delete">
              <svg class="h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
              </svg>
            </button>
              <label class="flex items-center" title="Mark complete">
                <input type="checkbox" class="complete-checkbox h-5 w-5 rounded-md border-2 border-indigo-200 text-indigo-600 focus:ring-2 focus:ring-indigo-500 focus:ring-offset-1 cursor-pointer" ${isDone ? "checked" : ""} />
              </label>
          </div>
        </div>
        <div class="task-detail hidden border-t border-gray-100 pt-3 flex flex-col gap-2">
          <p class="task-desc text-sm text-gray-700">${task.desc ? task.desc : "No description."}</p>
          <div class="text-xs text-gray-500 flex flex-col sm:flex-row sm:gap-4">
            <span>Created: ${createdAtText}</span>
            <span>Updated: ${updatedAtText}</span>
          </div>
        </div>
      `;

      const detail = li.querySelector(".task-detail");
      const toggleBtn = li.querySelector(".toggle-btn");
      const checkbox = li.querySelector(".complete-checkbox");
      const titleEl = li.querySelector(".task-title");
      const descEl = li.querySelector(".task-desc");

      function applyCompletion(done) {
        titleEl.classList.toggle("line-through", done);
        titleEl.classList.toggle("text-gray-400", done);
        descEl.classList.toggle("line-through", done);
        descEl.classList.toggle("text-gray-400", done);
      }

      applyCompletion(isDone);

      toggleBtn.addEventListener("click", () => {
        const isHidden = detail.classList.toggle("hidden");
        toggleBtn.classList.toggle("rotate-90", !isHidden);
      });

      checkbox.addEventListener("change", async (e) => {
        const completed = e.target.checked;
        applyCompletion(completed);
        await updateDoc(doc(db, "users", userId, "tasks", docSnap.id), {
          completed,
          updatedAt: new Date(),
        });
      });

      li.querySelector(".edit-btn").addEventListener("click", () => {
        editingTaskId = docSnap.id;
        titleInput.value = task.title || "";
        descInput.value = task.desc || "";
        saveTaskBtn.textContent = "Update Task";
        formContainer.classList.remove("hidden");
        titleInput.focus();
      });

      li.querySelector(".delete-btn").addEventListener("click", async () => {
        await deleteDoc(
          doc(db, "users", userId, "tasks", docSnap.id)
        );
      });

      taskList.appendChild(li);
    });
  });
}

async function addTask() {
  const title = titleInput.value.trim();
  const desc = descInput.value.trim();
  if (!title) return alert("Task title required");

  const user = auth.currentUser;
  if (!user) return;

  if (editingTaskId) {
    await updateDoc(doc(db, "users", user.uid, "tasks", editingTaskId), {
      title,
      desc,
      updatedAt: new Date(),
    });
  } else {
    await addDoc(collection(db, "users", user.uid, "tasks"), {
      title,
      desc,
      completed: false,
      createdAt: new Date(),
    });
  }

  editingTaskId = null;
  titleInput.value = "";
  descInput.value = "";
  saveTaskBtn.textContent = "Save Task";
  formContainer.classList.add("hidden");
}

// UI HANDLERS
function initTaskForm() {
  showFormBtn.addEventListener("click", () => {
    editingTaskId = null;
    saveTaskBtn.textContent = "Save Task";
    titleInput.value = "";
    descInput.value = "";
    formContainer.classList.remove("hidden");
  });

  cancelTaskBtn.addEventListener("click", () => {
    editingTaskId = null;
    saveTaskBtn.textContent = "Save Task";
    titleInput.value = "";
    descInput.value = "";
    formContainer.classList.add("hidden");
  });

  saveTaskBtn.addEventListener("click", addTask);
}

function setView(view) {
  const isTasks = view === "tasks";
  tasksContent.classList.toggle("hidden", !isTasks);
  calendarContent.classList.toggle("hidden", isTasks);
  if (isTasks) {
    tasksTab.classList.add("bg-indigo-600", "text-white");
    tasksTab.classList.remove("text-gray-700", "hover:bg-gray-100");
    calendarTab.classList.remove("bg-indigo-600", "text-white");
    calendarTab.classList.add("text-gray-700", "hover:bg-gray-100");
  } else {
    calendarTab.classList.add("bg-indigo-600", "text-white");
    calendarTab.classList.remove("text-gray-700", "hover:bg-gray-100");
    tasksTab.classList.remove("bg-indigo-600", "text-white");
    tasksTab.classList.add("text-gray-700", "hover:bg-gray-100");
  }
}

function initNavigation() {
  tasksTab.addEventListener("click", () => setView("tasks"));
  calendarTab.addEventListener("click", () => setView("calendar"));
  menuBtn.addEventListener("click", () =>
    sidebar.classList.toggle("hidden")
  );
}

// LOGOUT
logoutBtn.addEventListener("click", async () => {
  await signOut(auth);
  window.location.href = "index.html";
});

// INIT
document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  initTaskForm();
  setView("tasks");
});
