import * as Logic from "./logic.js";

const content = document.querySelector("#content");

export function init() {
  const { projects, activeProjectId } = Logic.getState();
  for (let i = 0; i < projects.length; i++) {
    const project = projects[i];
    const projectDiv = document.createElement("div");
    const projectTitle = document.createElement("h2");
    projectTitle.textContent = project.title;
    projectDiv.appendChild(projectTitle);
    const todos = project.todos;
    for (let j = 0; j < todos.length; j++) {
      const todo = todos[j];
      const todoTitle = document.createElement("p");
      todoTitle.textContent = todo.title;
      projectDiv.appendChild(todoTitle);
    }
    content.appendChild(projectDiv);
  }
}
