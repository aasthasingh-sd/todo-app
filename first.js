let taskList = document.querySelector("#Task-List");
let bttn = document.querySelector(".btn");
let input=document.querySelector("#taskinput");
let completeList = document.querySelector("#completed-list");
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function storeTasks(){
    taskList.innerHTML="";
    completeList.innerHTML="";

    tasks.forEach((task,index) => {
        let li=document.createElement("li");
        li.innerText=task.text;

    //time function
    let time=document.createElement("small");
        time.innerText = task.time ||"";
        li.appendChild(time);


    //delete button
    let delBtn = document.createElement("button");
    delBtn.innerText ="Delete";

    li.appendChild(delBtn);

    //delete function
    delBtn.addEventListener("click",()=>{
        tasks.splice(index,1);
        localStorage.setItem("tasks",JSON.stringify(tasks));
        storeTasks();
    });

    if(!task.completed) {
        //edit button
    let edtbtn = document.createElement("button");
    edtbtn.innerText="Edit";
    li.appendChild(edtbtn);

    //edit function
    edtbtn.addEventListener("click",()=>{
        let newText=prompt("Edit your task:",task.text);
        if(newText!== null && newText.trim() !== ""){
        tasks[index].text=newText.trim();
        localStorage.setItem("tasks",JSON.stringify(tasks));
        storeTasks();
        }
    })

    //complete button
    let compBtn = document.createElement("button");
    compBtn.innerText="Complete";
    li.appendChild(compBtn);

    //complete function
    compBtn.addEventListener("click",()=>{
        tasks[index].completed=true;
        localStorage.setItem("tasks",JSON.stringify(tasks));
        storeTasks();

    });
    taskList.appendChild(li);
    } else{
        completeList.appendChild(li);
    }  
    });
    }
    
    //add tasks
    bttn.addEventListener("click",()=>{
    let taskText= input.value.trim();
    if(taskText===""){
        alert("Please add your today's task");
        return;
    }
    
    tasks.push({text:taskText,completed:false,time:new Date().toLocaleString});
    localStorage.setItem("tasks",JSON.stringify(tasks));
    input.value="";
    
    storeTasks();

});

storeTasks();