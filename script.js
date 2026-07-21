const createTask = document.querySelector(".createTask")
const overlay = document.querySelector(".overlay")
const form = document.querySelector("form")
const h5 = document.querySelector("h5")
const cardBox = document.querySelector(".card-box")
const addTask = document.querySelector(".addTask")

let edited = null

createTask.addEventListener("click",()=>{
   overlay.style.display  = "flex"
   
   h5.addEventListener("click",()=>{
    overlay.style.display  = "none"
   })
})

let cards = JSON.parse(localStorage.getItem("products")) || []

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
                    <button onclick="completeTask(${idx})" class="complete">Complete</button>
                    <button onclick="remove(${idx})" class="del">Delete</button>
                 </div>
               <div class = "done">
                  <div>Task is Completed</div>
                </div>  
               <div class="done" style="display:${elem.completed ? 'flex' : 'none'}">
    <div>Task is Completed</div>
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
        localStorage.setItem("products",JSON.stringify(cards))
    }else{
        cards.push(obj)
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
    localStorage.setItem("products",JSON.stringify(cards))
    ui()
}

function completeTask(idx){
      cards[idx].completed = true
      localStorage.setItem("products",JSON.stringify(cards))
      ui()
    }

