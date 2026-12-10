const INITIAL_TASKS = [
  { id: 1, title: "Mount intake roller brackets", subteam: "Build", assignee: "Maya", status: "To-Do" },
  { id: 2, title: "Tune PID drive straight routine", subteam: "Coding", assignee: "Colin", status: "In-Progress" },
  { id: 3, title: "Create portfolio framework on Canva", subteam: "Portfolio", assignee: "Noah", status: "Completed" }
];

function cardSort(taskId) {
  const task = INITIAL_TASKS.find(item => item.id === taskId);

  if (task.status === "To-Do")
  {
    renderToDoTask();
  }

  else if (task.status == "Completed") {
    renderCompleteTask();
  }

  else if (task.status == "In-Progress") {
    renderInProgressTask();
  }
}

function moveTaskToDo() {

}

function moveTaskInProgress() {

}

function moveTaskCompleted() {

}