const cl =console.log;

   // select HTML

const tourForm = document.getElementById('tourForm');
const nameControl = document.getElementById('tName');
const emailControl = document.getElementById('tEmail');
const contactControl = document.getElementById('tContact');
const addressControl = document.getElementById('tAddress');
const destinationControl = document.getElementById('tDestination');
const packageControl = document.getElementById('tPackage');
const departureControl = document.getElementById('tDeparture');
const travellerControl = document.getElementById('tNoftrvl');
const submitbtn = document.getElementById('submitbtn');


const updateBtn = document.getElementById('updateBtn');

const traveller = document.getElementById('traveller');
// array of object

let tArr = [
   {
      "trvlId":1,
      "tName":"Sandesh Verme",
      "tEmail":"sv@gmail.com",
      "tContact":"2456789430",
      "tAddress":"Delhi",
      "tDestination":"Kerala",
      "tPackage":"All-Inclusive Packages",
      "tDeparture":"2027-10-10",
      "tNoftrvl": 4
   },
   {
      "trvlId":2,
      "tName":"Smruti Nikam",
      "tEmail":"sn@gmail.com",
      "tContact":"2456789430",
      "tAddress":"Bihar",
      "tDestination":"Jammu Kashmir",
      "tPackage":"Escorted Packages",
      "tDeparture":"2028-12-20",
      "tNoftrvl": 2
   },
   {
   "trvlId":3,
      "tName":"Nehal Singh",
      "tEmail":"ns@gmail.com",
      "tContact":"2456789430",
      "tAddress":"Pune",
      "tDestination":"Rajasthan",
      "tPackage":"Dynamic Packages",
      "tDeparture":"2027-09-26",
      "tNoftrvl": 4

}
      
   
];

// Read function

function createTable(arr){
    let result = " ";
    arr.forEach((t,i)=>{
        result += `<tr id="${t.tId}">
        <td>${i+1}</td>
        <td>${t.tName}</td>
        <td>${t.tEmail}</td>
        <td>${t.tContact}</td>
        <td>${t.tAddress}</td>
        <td>${t.tPackage}</td>
        <td>${t.tDeparture}</td>
        <td>${t.tDestination}</td>
        <td>${t.tNoftrvl}</td>
        
        
        <td>
           <button class="btn btn-sm btn-outline-info" data-id="${t.trvlId}" onclick="onEdit(this)">
           <i class="fa-solid fa-user-pen"></i>
           </button>
        </td>

        <td>
           <button class="btn btn-sm btn-outline-danger" data-id="${t.trvlId}" onclick="onRemove(this)">
           <i class="fa-solid fa-cloud-arrow-up"></i>
           </button>
        </td>
    </tr> `
    })

    traveller.innerHTML = result;
}
createTable(tArr);

// create function

function ontrvlAdd(eve){
    eve.preventDefault();

    let tObj = {
        tName : nameControl.value,
        tEmail :  emailControl.value,
        tContact : contactControl.value,
        tAddress : addressControl.value,
        tDestination : destinationControl.value,
        tPackage : packageControl.value,
        tDeparture :departureControl.value,
        tNoftrvl : travellerControl.value,
        trvlId : crypto.randomUUID()
    }
    cl(tObj);
    
    tArr.push(tObj);
    createTable(tArr)
    tForm.reset();
}  

// Edit function
function onEdit(ele){
    let Edit_ID = ele.getAttribute("data-id")
    cl(Edit_ID)

    let Edit_Obj = tArr.find(e=>{
        return e.trvlId == Edit_ID
    })
        nameControl.value=Edit_Obj.tName;
        emailControl.value=Edit_Obj.tEmail;
        contactControl.value=Edit_Obj.tContact;
        addressControl.value=Edit_Obj.tAddress;
        destinationControl.value=Edit_Obj.tDestination;
        packageControl.value=Edit_Obj.tPackage;
        departureControl.value=Edit_Obj.tDeparture;
        travellerControl.value=Edit_Obj.tNoftrvl; 

        tForm.setAttribute('edit-id',Edit_ID);
        submitBtn.classList.add('d-none');
        updateBtn.classList.remove('d-none');
    }

    // update function

    function ontrvlUpdate(){
        let update_ID=tForm.getAttribute('edit-id');
        let update_Obj={
        trvlId:update_ID,
        tName : nameControl.value,
        tEmail :  emailControl.value,
        tContact : contactControl.value,
        tAddress : addressControl.value,
        tDestination : destinationControl.value,
        tPackage : packageControl.value,
        tDeparture :departureControl.value,
        tNoftrvl : travellerControl.value,
        trvlId : crypto.randomUUID()
        };
        cl(update_Obj);

        let getIndex=tArr.findIndex(e=>{
            return e.trvlId == update_ID;
        });
        tArr[getIndex]=update_Obj;
        tForm.reset()
        submitBtn.classList.remove('d-none')
        updateBtn.classList.add('d-none')
        tForm.removeAttribute('edit-id')
        

        createTable(tArr)

    }

    //remove function

    function onRemove(ele){
        let getconfirm=confirm('are you sure?');

        if(getconfirm){
            let REMOVE_ID = ele.getAttribute('data-id');

            let removeIndex = tArr.findIndex(e => e.trvlId==REMOVE_ID);
            if(removeIndex !== -1){
            tArr.splice(removeIndex,1);
            createTable(tArr);
            }
        }
        
    }
    

  tForm.addEventListener('submit',ontrvlAdd);
  updateBtn.addEventListener('click',ontrvlUpdate);

  