document.addEventListener('DOMContentLoaded', () => {
    const initialScreen = document.getElementById('initial-screen');
    const kanbanScreen = document.getElementById('kanban-screen');
    const startButton = document.getElementById('start-kanban');
    const statusFilter = document.getElementById('status-filter');
    const kanbanBoard = document.getElementById('kanban-board');
  
    const showKanban = () => {
      initialScreen.classList.add('hidden');
      kanbanScreen.classList.remove('hidden');
      loadTasks();
    };
  
    startButton.addEventListener('click', showKanban);
  
    const loadTasks = () => {
      fetch(`http://localhost:3000/tasks?status=${statusFilter.value}`)
        .then(response => response.json())
        .then(tasks => {
          clearBoard();
          tasks.forEach(task => addTaskToBoard(task));
        })
        .catch(err => console.error('Erro ao carregar tarefas:', err));
    };
  
    const clearBoard = () => {
      const taskContainers = kanbanBoard.querySelectorAll('.tasks');
      taskContainers.forEach(container => container.innerHTML = '');
    };
  
    const addTaskToBoard = (task) => {
      const column = kanbanBoard.querySelector(`[data-status="${task.status}"] .tasks`);
      if (column) {
        const taskElement = document.createElement('div');
        taskElement.classList.add('task');
        taskElement.textContent = task.title;
        taskElement.addEventListener('click', () => showTaskDetails(task));
        column.appendChild(taskElement);
      }
    };
  
    const showTaskDetails = (task) => {
      alert(`Detalhes da tarefa:\n\nTítulo: ${task.title}\nDescrição: ${task.description}`);
    };
  });
  