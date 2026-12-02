function Add() {
  let input = document.getElementById("inp");
  let text = input.value.trim();

  if (text === "") {
    alert("Please enter a task!");
    return;
  }

  let taskDiv = document.createElement("div");
  taskDiv.className = "task";

  taskDiv.innerHTML = `
    <p>${text}</p>
    <button onclick="removeTask(this)">Remove</button>
  `;

  document.getElementById("task-list").appendChild(taskDiv);
  input.value = "";
}

function removeTask(button) {
  button.parentElement.remove();
}
