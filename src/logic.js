import Project from "./project.js";
import Todo from "./todo.js";

let projects = [];
let activeProjectId = 0;

export function init() {
  const inbox = new Project("Inbox");
  projects.push(inbox);
  const demo = new Todo("Buy milk", "...");
  inbox.todos.push(demo);
}

export function createProject(title) {
  let project = new Project(title);
  projects.push(project);
}

export function deleteProject(id) {
  projects.splice(id, 1);
  activeProjectId = 0;
}

export function setActiveProject(id) {
  activeProjectId = id;
}

export function addTodo(projectId, title, desc) {
  let project = projects[projectId];
  project.todos.push(new Todo(title, desc));
}

export function deleteTodo(projectId, todoId) {
  let project = projects[projectId];
  project.todos.splice(todoId, 1);
}

export function toggleTodo(projectId, todoId) {
  let project = projects[projectId];
  let todo = project.todos[todoId];
  todo.toggleDone();
}

export function getState() {
  return { projects, activeProjectId };
}
