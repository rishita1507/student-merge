const stdform=document.getElementById('stdform')
const fnameControl=document.getElementById('fname')
const lnameControl=document.getElementById('lname')
const emailControl=document.getElementById('email')
const contactControl=document.getElementById('contact')
const bloodgroupControl=document.getElementById('bloodGroup')
const student = document.getElementById('student')
const submitbtn=document.getElementById('submitbtn')
const updatebtn =document.getElementById('updatebtn')

let stdsArr = [
    {

        fname: "Rahul",
        lname: "Patil",
        email: "rahul@gmail.com",
        contact: "9876543210",
        bloodGroup: "A+",
        stdId:125
    },
    {

        fname: "Priya",
        lname: "Sharma",
        email: "priya@gmail.com",
        contact: "9876543211",
        bloodGroup: "B+",
        stdId:126
    },
    {

        fname: "Aman",
        lname: "Khan",
        email: "aman@gmail.com",
        contact: "9876543212",
        bloodGroup: "O+",
        stdId:127
    },
    {

        fname: "Sneha",
        lname: "Joshi",
        email: "sneha@gmail.com",
        contact: "9876543213",
        bloodGroup: "AB+",
        stdId:128
    },
    {

        fname: "Riya",
        lname: "Deshmukh",
        email: "riya@gmail.com",
        contact: "9876543214",
        bloodGroup: "O-",
        stdId:129
    }
];

function createtable(arr){
    let result='';
    arr.forEach((std,i)=>{
        result+=`<tr id="${std.stdId}">
        <td>${i+1}</td>
        <td>${std.fname}</td>
        <td>${std.lname}</td>
        <td>${std.email}</td>
        <td>${std.contact}</td>
        <td>${std.bloodGroup}</td>

        <td>
        <button class ="btn btn-sm btn-outline-info" data-id="${std.stdId}" onclick="onEdit(this)">
        <i class ="fa-solid fa-pen-to-square"></i>
        </button>
        </td>

        <td>
        <button class ="btn btn-sm btn-outline-danger" data-id="${std.stdId}" onclick="onRemove(this)">
        <i class ="fa-solid fa-trash"></i>
        </button>
        </td>
        </tr>

    
        `
    })
    student.innerHTML=result;
}
createtable(stdsArr);

// ADD FUNCTIONALITY
  
function onstdAdd(eve){
  eve.preventDefault();

  let stdObj = {
    fname:fnameControl.value,
    lname:lnameControl.value,
    email:emailControl.value,
    contact:contactControl.value,
    bloodGroup:bloodgroupControl.value,
    stdId:crypto.randomUUID()
  }
  console.log(stdObj)
  stdsArr.push(stdObj)
  createtable(stdsArr)
  stdform.reset();
//remove functionallity
}
function onRemove(ele){
    let getConfirm = confirm('are you sure?')
    if (getConfirm){
        let Remove_ID = ele.dataset.id;
        let removeIndex=stdsArr.findIndex(t=> t.stdId == Remove_ID)
        stdsArr.splice(removeIndex,1)

        let li = document.getElementById(Remove_ID)
        li.remove()
        createtable(stdsArr);
    }

}
}
stdform.addEventListener('submit',onstdAdd) 
