// get container for task 
const AllTask = document.querySelector('.AllTask')
const NewTaskcontainer = document.querySelector('.NewTask')
const PendingTaskcontainer = document.querySelector('.PendingTask')
const ProgressTaskcontainer = document.querySelector('.progessTask')
const CompletedTaskcontainer = document.querySelector('.CompletedTask')

// get date 

const now = new Date()
const todayDate = new Date().toISOString().split('T')[0]; 
const currentTime = now.toLocaleTimeString();

// Popups

const TaskBtn = document.getElementById('TaskBtn')
const TaskModel = document.getElementById('TaskModel')
const closeBtn = document.getElementById('closeBtn')

const showModel = () => {
  TaskModel.style.display = 'block'
}
const closeModel = () => {
  TaskModel.style.display = 'none'
}

TaskBtn.addEventListener("click", showModel)
closeBtn.addEventListener("click", closeModel)

// Get  Form field Data 
const PopupForm = document.getElementById('PopupForm')

PopupForm.addEventListener("submit", (e) => {
  e.preventDefault()
  const title = document.getElementById('TaskTitle').value
  const Discrption = document.getElementById('TaskDiscrption').value
  const priority = document.getElementById('priority').value
  const Status = document.getElementById('Status').value
  const startDate = document.getElementById('sDate').value
  const endDate = document.getElementById('eDate').value
  const Category = document.getElementById('Category').value
  // localStorage 
  let formData = JSON.parse(localStorage.getItem('formData')) || []
  if (editId) {
    formData = formData.map(item => {
      if (item.id == editId) {
        return {
          ...item,
          title: title,
          discrption: Discrption,
          priority: priority,
          status: Status,
          startDate: startDate,
          endDate: endDate,
          category: Category,
        };
      }
      return item;
    });
    localStorage.setItem("formData", JSON.stringify(formData));
    editId = null;
    closeModel();
    PopupForm.reset();
    showTask(AllTask, formData);
    filterByStatus('New', NewTaskcontainer)
    filterByStatus('Pending', PendingTaskcontainer)
    filterByStatus('Completed', CompletedTaskcontainer)
    filterByStatus('Inprogess', ProgressTaskcontainer)
    editId = null; // reset after update

  }
  else {
    const NewForm = ({
      id: Date.now(),
      createdAt: todayDate,
      time: currentTime,
      title: title,
      discrption: Discrption,
      priority: priority,
      status: Status,
      startDate: startDate,
      endDate: endDate,
      category: Category,
    })
    formData.push(NewForm)
    localStorage.setItem("formData", JSON.stringify(formData))
    closeModel()
    PopupForm.reset()
    showTask(AllTask, formData)
    filterByStatus('New', NewTaskcontainer)
    filterByStatus('Pending', PendingTaskcontainer)
    filterByStatus('Completed', CompletedTaskcontainer)
    filterByStatus('Inprogess', ProgressTaskcontainer)
  }
})

// show Task 

const showTask = (container, data) => {
  container.innerHTML = data.length === 0
    ? 'No Task'
    : data.map((item) => {
      return `
          <div class='taskCards' data-id="${item.id}">
           <h4 class='font-[600] text-[20px] mb-2'>${item.title}</h4>
           <p class='text-[15px] mb-2'>${item.discrption}</p>
           <div class='flex item-center justify-between my-3 gap-5'>
            <p> Start Date- ${item.startDate}</p>
            <p>End Date - ${item.endDate}</p>
           </div>
          <div class='flex item-center justify-between my-3'>
            <p>Priority- ${item.priority}</p>
            <p> Status- ${item.status}</p>
           </div>
           <div>
               ${item.createdAt}
               ${now}
           </div>
           <div class='cardBottom'>
              <button class='editBtn' data-val ='${item.id}'>Edit</button>
              <button class='delBtn' data-val ='${item.id}'>Delete</button>
           </div>
          </div>
        `;
    }).join('');
};

// Edit task 
const TaskWrap = document.querySelector('.TaskWrap')
const TaskListBoard = document.querySelector('.TaskListBoard')
TaskListBoard.addEventListener("click", (e) => {
  const clickEdit = e.target.closest('.editBtn')
  if (!clickEdit) return;
  const editVal = clickEdit.dataset.val
  EditPopup(editVal)
})
let editId = null;
const EditPopup = (id) => {
  const formData = JSON.parse(localStorage.getItem('formData')) || []
  const editedData = formData.find((item) => item.id == id)
  if (!editedData) return
  editId = id
  document.getElementById('TaskTitle').value = editedData.title
  document.getElementById('TaskDiscrption').value = editedData.discrption
  document.getElementById('priority').value = editedData.priority
  document.getElementById('Status').value = editedData.status
  document.getElementById('sDate').value = editedData.startDate
  document.getElementById('eDate').value = editedData.endDate
  document.getElementById('Category').value = editedData.category
  showModel()
}

// Delete Task 
TaskListBoard.addEventListener("click", (e) => {
  const clickdelete = e.target.closest('.delBtn')
  if (!clickdelete) return;
  const deleteVal = clickdelete.dataset.val
  deletePopup(deleteVal)
})
const deletePopup = (id) => {
  const formData = JSON.parse(localStorage.getItem('formData')) || []
  const DeleteData = formData.filter((item) => {
    return item.id != id
  })
  if (!DeleteData) return
  localStorage.setItem("formData", JSON.stringify(DeleteData))
  showTask(AllTask, DeleteData)

}


// fillter by status 
const filterByStatus = (status, container) => {
  const formData = JSON.parse(localStorage.getItem('formData')) || []

  const filteredData = formData.filter(item => item.status === status)

  showTask(container, filteredData)
}


// Event delegation 
document.addEventListener('click', (e) => {
  if (e.target.closest('.editBtn') || e.target.closest('.delBtn')) return;

  const card = e.target.closest('.taskCards')
  if (!card) return;

  const id = card.dataset.id;
  window.location.href = `task.html?id=${id}`;
});

// Toast Notification Queue
const ToastPopup = () => {
  const formData = JSON.parse(localStorage.getItem('formData')) || []
  const datefillter = formData.filter(item => item.priority == 'High' )
  ToastData(datefillter)
}
const ToastPopupContainer = document.getElementById('ToastPopup')
const ToastData = (data)=> {
ToastPopupContainer.innerHTML = data.map(item=> (
  `<div class='toastcard'>
      <h4>${item.title}</h4>
      <p>${item.priority}</p>
      <small>${item.endDate}</small>
  </div>`
)).join('')

let card = document.querySelectorAll('.toastcard')
let currentIndex = 0;
 card.forEach(item => item.classList.remove('active'))
   card[currentIndex].classList.add('active');
   setInterval(()=>{
      card[currentIndex].classList.remove('active');
      currentIndex++
        if (currentIndex >= card.length) {
    currentIndex = 0;
  }

  // next show
  card[currentIndex].classList.add('active');

   },5000)
 
}


// show data on load 
window.addEventListener("load", () => {
  const formData = JSON.parse(localStorage.getItem('formData')) || []
  showTask(AllTask, formData)
  showTask(AllTask, formData)
  filterByStatus('New', NewTaskcontainer)
  filterByStatus('Pending', PendingTaskcontainer)
  filterByStatus('Completed', CompletedTaskcontainer)
  filterByStatus('Inprogess', ProgressTaskcontainer)
  ToastPopup()
  PopupForm.reset();
})