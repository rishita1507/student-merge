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

// Edit
function onEdit(ele){
    let Edit_Id=ele.getAttribute("data-id")
    console.log(Edit_Id)
    let Edit_Obj=stdsArr.find(e=>e.stdId == Edit_Id)
    console.log(Edit_Obj)
    fnameControl.value=Edit_Obj.fname,
    lnameControl.value=Edit_Obj.lname,
    emailControl.value=Edit_Obj.email,
    contactControl.value=Edit_Obj.contact,
    bloodgroupControl.value=Edit_Obj.bloodGroup
    submitbtn.classList.add('d-none')
    updatebtn.classList.remove('d-none')
    stdform.setAttribute('edit-id',Edit_Id)
    // console.log(stu)
}

// update
function onupdate(){
    let update_Id=stdform.getAttribute('edit-id')
    console.log(update_Id)
    let updated_Obj={
         fname:fnameControl.value,
        lname:lnameControl.value,
        email:emailControl.value,
        contact:contactControl.value,
        bloodGroup:bloodgroupControl.value

    }
    console.log(updated_Obj)
    let getIndex=stdsArr.findIndex(e=>e.stdId == update_Id)
    console.log(getIndex)
    stdsArr[getIndex]=updated_Obj
    stdform.reset()
    submitbtn.classList.remove('d-none')
    updatebtn.classList.add('d-none')
    stdform.removeAttribute('edit-id')
    createtable(stdsArr)

    

}
updatebtn.addEventListener('click',onupdate)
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
}
stdform.addEventListener('submit',onstdAdd) 
//remove functionallity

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
