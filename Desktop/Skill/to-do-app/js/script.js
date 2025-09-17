const taskForm = document.getElementById('taskForm');
const taskInput = document.getElementById('taskInput');
const taskDateTime = document.getElementById('taskDateTime');
const taskList = document.getElementById('taskList');

taskForm.addEventListener('submit', function (e) {
  e.preventDefault();
  addTask(taskInput.value, taskDateTime.value);
  taskInput.value = '';
  taskDateTime.value = '';
});

function addTask(text, dateTime) {
  const li = document.createElement('li');

  const taskText = document.createElement('span');
  taskText.textContent = `${text} (${new Date(dateTime).toLocaleString()})`;

  const completeBtn = document.createElement('button');
  completeBtn.textContent = '✔';
  completeBtn.onclick = () => {
    taskText.classList.toggle('completed');
  };

  const editBtn = document.createElement('button');
  editBtn.textContent = '✎';
  editBtn.onclick = () => {
    const newText = prompt('Edit task:', text);
    if (newText) {
      taskText.textContent = `${newText} (${new Date(dateTime).toLocaleString()})`;
    }
  };

  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = '🗑';
  deleteBtn.onclick = () => {
    taskList.removeChild(li);
  };

  li.appendChild(taskText);
  li.appendChild(completeBtn);
  li.appendChild(editBtn);
  li.appendChild(deleteBtn);
  taskList.appendChild(li);
}
