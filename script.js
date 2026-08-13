const defaultStudents=[
 {name:"Arun Kumar",reg:"101"},
 {name:"Priya",reg:"102"},
 {name:"Karthik",reg:"103"}
];
let students=JSON.parse(localStorage.getItem("students"))||defaultStudents;
let records=JSON.parse(localStorage.getItem("attendance"))||[];

function goTo(id){document.getElementById(id).scrollIntoView({behavior:"smooth"});}
function now(){const d=new Date();return {date:d.toLocaleDateString(),time:d.toLocaleTimeString()};}
function startCamera(){document.getElementById("camera").innerHTML="📷<span>Camera Started</span>";document.getElementById("cameraStatus").textContent="Camera ready. Click Recognize Student for the demo.";}
function recognizeStudent(){
 if(!students.length){alert("Please add a student first.");return;}
 const s=students[Math.floor(Math.random()*students.length)], t=now();
 document.getElementById("name").textContent=s.name;
 document.getElementById("reg").textContent=s.reg;
 document.getElementById("date").textContent=t.date;
 document.getElementById("time").textContent=t.time;
 document.getElementById("status").textContent="Present";
 document.getElementById("status").parentElement.classList.add("present");
 document.getElementById("camera").innerHTML="✅<span>Face Recognized: "+s.name+"</span>";
 document.getElementById("cameraStatus").textContent="Attendance marked successfully.";
 records.push({name:s.name,reg:s.reg,date:t.date,time:t.time,status:"Present"});
 localStorage.setItem("attendance",JSON.stringify(records));renderReport();
}
document.getElementById("studentForm").addEventListener("submit",e=>{
 e.preventDefault();
 const name=document.getElementById("studentName").value.trim();
 const reg=document.getElementById("studentReg").value.trim();
 students.push({name,reg});localStorage.setItem("students",JSON.stringify(students));
 e.target.reset();renderStudents();
});
function renderStudents(){
 document.getElementById("studentList").innerHTML=students.map((s,i)=>`<div class="student-item"><span>${s.name}</span><strong>${s.reg}</strong></div>`).join("");
}
function renderReport(){
 const body=document.getElementById("reportBody");
 body.innerHTML=records.map(r=>`<tr><td>${r.name}</td><td>${r.reg}</td><td>${r.date}</td><td>${r.time}</td><td class="present">${r.status}</td></tr>`).join("");
 document.getElementById("total").textContent=records.length;
 document.getElementById("present").textContent=records.filter(r=>r.status==="Present").length;
}
function clearReport(){
 if(confirm("Clear all attendance records?")){records=[];localStorage.removeItem("attendance");renderReport();}
}
renderStudents();renderReport();