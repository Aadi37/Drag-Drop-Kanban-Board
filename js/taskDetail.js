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

// Add Comments 
const commentForm = document.getElementById('commentForm')
commentForm.addEventListener("submit" ,(e)=> {
  e.preventDefault()
  const commentInput = document.getElementById('commentInput').value
  const formComments = JSON.parse(localStorage.getItem('formComments')) || []
   const commentsField = ({
      id:Date.now(),
      comment : commentInput,
      createdAt: new Date()
   })
   formComments.push(commentsField)
   localStorage.setItem("formComments",JSON.stringify(formComments))
   showComment(formComments)
})
const commentList = document.getElementById('commentList')
const showComment = (data)=> {
  commentList.innerHTML = data.map(item => (
    `<div class='commentCard'>
         <div>
            ${item.createdAt}
         </div>
        <p>${item.comment}</p>
    </div>`
  )).join('')
}

window.addEventListener("load" , ()=> {
    const formComments = JSON.parse(localStorage.getItem('formComments')) || []

  showComment(formComments)
})