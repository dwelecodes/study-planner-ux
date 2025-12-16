
/*
  app.js — Demo interactivity (no backend)
  Purpose: allow reviewers to interact with the prototype
  without requiring complex functionality.
*/

const DEFAULT_TASKS = [
  { task: "Discussion post draft", course: "UX Design", due: "Wed 11:59pm", priority: "High", status: "To-do" },
  { task: "Lab report outline", course: "Biology", due: "Fri 5:00pm", priority: "High", status: "In progress" },
  { task: "Practice set #4", course: "Math", due: "Thu 9:00pm", priority: "Medium", status: "To-do" },
  { task: "Flashcards (Chapter 7)", course: "Biology", due: "Tue", priority: "Low", status: "Done" },
];

function loadTasks(){
  const saved = localStorage.getItem("sp_tasks");
  return saved ? JSON.parse(saved) : DEFAULT_TASKS.slice();
}
function saveTasks(tasks){
  localStorage.setItem("sp_tasks", JSON.stringify(tasks));
}

function priorityTag(p){
  const cls = p.toLowerCase() === "high" ? "high" : (p.toLowerCase() === "medium" ? "med" : "low");
  return `<span class="tag ${cls}">${p}</span>`;
}

function renderTasks(tasks){
  const tbody = document.querySelector("#tasksTable tbody");
  if(!tbody) return;

  tbody.innerHTML = tasks.map(t => `
    <tr>
      <td>${t.task}</td>
      <td>${t.course}</td>
      <td>${t.due}</td>
      <td>${priorityTag(t.priority)}</td>
      <td class="status">${t.status}</td>
    </tr>
  `).join("");
}

function applyFilters(allTasks){
  const search = (document.getElementById("searchInput")?.value || "").toLowerCase().trim();
  const filter = document.getElementById("statusFilter")?.value || "all";

  return allTasks.filter(t => {
    const hay = `${t.task} ${t.course} ${t.due} ${t.priority} ${t.status}`.toLowerCase();
    const okSearch = !search || hay.includes(search);
    const okStatus = filter === "all" || t.status.toLowerCase().startsWith(filter);
    return okSearch && okStatus;
  });
}

function initTasksPage(){
  const table = document.getElementById("tasksTable");
  if(!table) return;

  let tasks = loadTasks();
  saveTasks(tasks);
  renderTasks(tasks);

  const searchInput = document.getElementById("searchInput");
  const statusFilter = document.getElementById("statusFilter");

  function rerender(){
    const filtered = applyFilters(tasks);
    renderTasks(filtered);
  }

  searchInput?.addEventListener("input", rerender);
  statusFilter?.addEventListener("change", rerender);

  document.getElementById("addTaskBtn")?.addEventListener("click", () => {
    // Dummy "Add task" flow: prompt-based for speed (no forms required)
    const task = prompt("Task name (demo):", "Read chapter notes");
    if(!task) return;
    const course = prompt("Course (demo):", "UX Design") || "Course";
    const due = prompt("Due (demo):", "Sun 8:00pm") || "TBD";
    const priority = prompt("Priority (High/Medium/Low):", "Medium") || "Medium";
    const status = prompt("Status (To-do/In progress/Done):", "To-do") || "To-do";

    tasks.unshift({ task, course, due, priority, status });
    saveTasks(tasks);
    rerender();
  });

  document.getElementById("clearTasksBtn")?.addEventListener("click", () => {
    if(!confirm("Reset demo tasks to default?")) return;
    tasks = DEFAULT_TASKS.slice();
    saveTasks(tasks);
    // reset filters too
    if(searchInput) searchInput.value = "";
    if(statusFilter) statusFilter.value = "all";
    renderTasks(tasks);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initTasksPage();
});
