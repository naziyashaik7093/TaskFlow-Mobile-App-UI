document.querySelectorAll('[data-go]').forEach(button => {
  button.addEventListener('click', () => {
    const target = document.getElementById(button.dataset.go);
    if (target) target.scrollIntoView({behavior: 'smooth', block: 'center'});
  });
});
document.querySelectorAll('nav [data-go]').forEach(item => {
  item.addEventListener('click', () => {
    const target = document.getElementById(item.dataset.go);
    if (target) target.scrollIntoView({behavior: 'smooth', block: 'center'});
  });
});
const addTask = document.getElementById('addTask');
if (addTask) addTask.addEventListener('click', () => {
  const title = prompt('Enter a task name:');
  if (!title || !title.trim()) return;
  const row = document.createElement('div');
  row.className = 'task-item';
  row.innerHTML = '<span class="check"></span><div><b></b><small>New task · Today</small></div>';
  row.querySelector('b').textContent = title.trim();
  addTask.parentNode.insertBefore(row, addTask);
});
document.querySelectorAll('.task-item .check').forEach(check => {
  check.addEventListener('click', () => {
    check.classList.toggle('checked');
    if (check.classList.contains('checked')) check.textContent = '✓';
    else check.textContent = '';
    check.closest('.task-item').classList.toggle('done', check.classList.contains('checked'));
  });
});
