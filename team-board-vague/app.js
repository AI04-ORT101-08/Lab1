let tasks = JSON.parse(localStorage.getItem("tasks") || "[]");
const order = ["todo","doing","done"];
function save(){ localStorage.setItem("tasks", JSON.stringify(tasks)); render(); }
function add(){ const v = document.getElementById("t").value; if(!v) return; tasks.push({title:v,status:"todo"}); document.getElementById("t").value=""; save(); }
function move(i){ tasks[i].status = order[(order.indexOf(tasks[i].status)+1)%3]; save(); }
function render(){ order.forEach(s => document.getElementById(s).innerHTML = "");
  tasks.forEach((t,i) => { const d = document.createElement("div"); d.innerHTML = t.title + " <button onclick=\"move("+i+")\">&rarr;</button>"; document.getElementById(t.status).appendChild(d); }); }
render();
