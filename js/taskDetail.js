const params = new URLSearchParams(window.location.search);
const taskId = params.get('id');
const formData = JSON.parse(localStorage.getItem('formData')) || [];
const task = formData.find(item => item.id == taskId);
const container = document.getElementById('taskDetail');

if (!task) {
  container.innerHTML = `<h2>Task Not Found</h2>`;
} else {
  container.innerHTML = `
    <h2>${task.title}</h2>
    <p>${task.discrption}</p>

    <p><strong>Priority:</strong> ${task.priority}</p>
    <p><strong>Status:</strong> ${task.status}</p>

    <p><strong>Start Date:</strong> ${task.startDate}</p>
    <p><strong>End Date:</strong> ${task.endDate}</p>

    <p><strong>Category:</strong> ${task.category}</p>

    <p><strong>Created At:</strong> ${task.createdAt}</p>
    <p><strong>Time:</strong> ${task.time}</p>
  `;
}