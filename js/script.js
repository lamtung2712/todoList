var input = document.getElementById('todoInput');
var addBtn = document.getElementById('addBtn');
var todoList = document.getElementById('todoList');

addBtn.addEventListener('click', function () {
  var text = input.value.trim();
  if (text === '') {
    return; 
  }


  var li = document.createElement('li');
  li.textContent = text;


  var doneBtn = document.createElement('button');
  doneBtn.textContent = 'Hoàn thành';
  doneBtn.className = 'todo-btn';
  doneBtn.addEventListener('click', function () {
    li.classList.toggle('completed');
  });


  var deleteBtn = document.createElement('button');
  deleteBtn.textContent = 'Xóa';
  deleteBtn.className = 'todo-btn';
  deleteBtn.addEventListener('click', function () {
    todoList.removeChild(li);
  });


  li.appendChild(doneBtn);
  li.appendChild(deleteBtn);


  todoList.appendChild(li);


  input.value = '';
  input.focus();
});
