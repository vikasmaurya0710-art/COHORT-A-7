const overlay = document.querySelector(".overlay")
const form = document.querySelector("form")
const h5 = document.querySelector("h5")
const cardBox = document.querySelector(".card-box")
const addTask = document.querySelector(".addTask")
const header = document.querySelector("header")
const h2 = document.querySelector("h2")
const h4 = document.querySelector("h4")
const theme = document.querySelector(".theme")
const body = document.body




let edited = null

let cards = JSON.parse(localStorage.getItem("products")) || []
let completed;
function updateCompletedCount() {
    completed = cards.filter(card => card.completed).length;
    h2.textContent = `Completed - ${completed}`;
    h4.textContent = `Pending - ${cards.length - completed}`;
}
updateCompletedCount()

let ui = ()=>{
    cardBox.innerHTML = ""
      cards.forEach((elem,idx) => {
        
             cardBox.innerHTML += `  
            <div class="userTaskCard">
                <div class="image">
                    <img src="./${elem.course}logo.png">
                </div>
                <h3>Task-info = ${elem.info}</h3>
                <div class="buttons">
                    <button onclick="update(${idx})" class="edit">Edit</button>
                   <button onclick="completeTask(${idx})"
 class="complete ${elem.completed ? "completed" : ""}">${elem.completed ? "Completed" : "Complete"}</button>
                    <button onclick="remove(${idx})" class="del">Delete</button>
                 </div>
               <div class = "done">
                  <div>Task is Completed</div>
                </div>  
               <div class="done" style="display:${elem.completed ? 'flex' : 'none'}">
    <div >Task is Completed</div>
</div>
            </div>`
      });
}
ui()
form.addEventListener("submit",(e)=>{
    e.preventDefault()
    console.log(e.target[0].value);
    
    let info = form[1].value
    let course = form[0].value
    
    if(info.trim()==="") {
        alert("fill all the fields")
        return
    }

    let obj = {
            info,
            course,
            completed:false
    }
    if(edited !== null){
        cards[edited] = obj
        edited = null
        addTask.textContent = "Add task"
        updateCompletedCount()
        localStorage.setItem("products",JSON.stringify(cards))
    }else{
        cards.push(obj)
        updateCompletedCount()
        localStorage.setItem("products",JSON.stringify(cards))
    }
        
    ui()
    
    overlay.style.display = "none"
    form.reset()
})

function update(a){
    overlay.style.display = "flex"
    form[1].value = cards[a].info
    edited = a
    addTask.textContent = "Udate Task"
}

function remove(idx){
    cards.splice(idx,1)
    updateCompletedCount()
    localStorage.setItem("products",JSON.stringify(cards))
    ui()
}

function completeTask(idx){
      cards[idx].completed = true
      updateCompletedCount() 
      localStorage.setItem("products",JSON.stringify(cards))
      ui()
    }

    let themes = localStorage.getItem("themee") || "black"
function colorChange(){
    body.style.backgroundColor = themes
}
colorChange()
header.addEventListener("click",(e)=>{
    console.log(e.target);
    
   if(e.target.classList.contains("clearTask")){
    cards.splice(0,cards.length)
    updateCompletedCount()
    localStorage.setItem("products",JSON.stringify(cards))
     ui()
   }
   if(e.target.value === "Dark Theme") {
          themes = "black"
          theme.value = "Light Theme"
    }else{
          themes = "white"
          theme.value = "Dark Theme"
    } 
     localStorage.setItem("themee",themes)
         colorChange()

    if(e.target.classList.contains("createTask")){

           overlay.style.display  = "flex"
   
            h5.addEventListener("click",()=>{
            overlay.style.display  = "none"
   })
    }

    if(e.target.value === "Completed"){

    }
    
})    

