const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const button = document.querySelector("button");

button.addEventListener("click", function () {
  let task = taskInput.value.trim();

  if (task === "") {
    alert("Vui lòng nhập tên công việc!");
    return;
  }

  let li = document.createElement("li");
  li.innerText = task;

  taskList.appendChild(li);

  taskInput.value = "";
});
