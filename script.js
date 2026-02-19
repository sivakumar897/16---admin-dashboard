const loginPage = document.getElementById("loginPage");
const dashboard = document.getElementById("dashboard");
const modal = document.getElementById("modal");

let users = JSON.parse(localStorage.getItem("users")) || [];

/* LOGIN */
function login(){
    loginPage.style.display="none";
    dashboard.style.display="flex";
    loadUsers();
}

/* NAVIGATION */
function showSection(id){
    document.querySelectorAll(".section").forEach(sec=>{
        sec.classList.remove("active");
    });
    document.getElementById(id).classList.add("active");
}

/* MODAL */
function openModal(){ modal.style.display="flex"; }
function closeModal(){ modal.style.display="none"; }

/* SAVE USER */
function saveUser(){
    let name=document.getElementById("modalName").value;
    let status=document.getElementById("modalStatus").value;

    if(!name) return alert("Enter name");

    users.push({name,status});
    localStorage.setItem("users",JSON.stringify(users));

    closeModal();
    loadUsers();
}

/* LOAD USERS */
function loadUsers(){
    let table=document.getElementById("userTable");
    table.innerHTML="";
    let active=0,inactive=0;

    users.forEach((u,i)=>{
        if(u.status==="Active") active++;
        else inactive++;

        table.innerHTML+=`
        <tr>
            <td>${u.name}</td>
            <td>${u.status}</td>
            <td>
                <button onclick="deleteUser(${i})">Delete</button>
            </td>
        </tr>`;
    });

    document.getElementById("totalCount").textContent=users.length;
    document.getElementById("activeCount").textContent=active;
    document.getElementById("inactiveCount").textContent=inactive;

    updateCharts(active,inactive);
}

/* DELETE */
function deleteUser(i){
    users.splice(i,1);
    localStorage.setItem("users",JSON.stringify(users));
    loadUsers();
}

/* SEARCH */
function searchUser(){
    let filter=document.getElementById("searchInput").value.toLowerCase();
    let rows=document.querySelectorAll("#userTable tr");
    rows.forEach(row=>{
        row.style.display=row.textContent.toLowerCase().includes(filter)?"":"none";
    });
}

/* CHARTS */
let barChart,lineChart;

function updateCharts(active,inactive){

    const barCtx=document.getElementById("barChart");
    const lineCtx=document.getElementById("lineChart");

    if(barChart) barChart.destroy();
    if(lineChart) lineChart.destroy();

    barChart=new Chart(barCtx,{
        type:"bar",
        data:{
            labels:["Active","Inactive"],
            datasets:[{
                label:"Users",
                data:[active,inactive],
                backgroundColor:["#10b981","#ef4444"]
            }]
        }
    });

    lineChart=new Chart(lineCtx,{
        type:"line",
        data:{
            labels:["Total","Active","Inactive"],
            datasets:[{
                label:"Statistics",
                data:[users.length,active,inactive],
                borderColor:"#3b82f6"
            }]
        }
    });
}

function logout(){
    dashboard.style.display="none";
    loginPage.style.display="flex";
}
