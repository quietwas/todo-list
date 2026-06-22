export default class Todo {
  constructor(title, desc) {
    this.title = title;
    this.desc = desc;
    this.done = false;
  }

  toggleDone() {
    this.done = !this.done;
  }
}
