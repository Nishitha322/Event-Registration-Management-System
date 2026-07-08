const API = "http://127.0.0.1:8000";

const form = document.getElementById("participantForm");

const button = document.getElementById("button");

const participantList = document.getElementById("participantList");

const search = document.getElementById("search");

let editMode = false;

let currentParticipant = "";

window.onload = () => {

    getParticipants();

};

form.addEventListener("submit", function(event){

    event.preventDefault();

    let participant = {

        participant_id: Number(document.getElementById("participant_id").value),

        full_name: document.getElementById("full_name").value,

        email: document.getElementById("email").value,

        phone: document.getElementById("phone").value,

        college: document.getElementById("college").value,

        event_name: document.getElementById("event_name").value,

        registration_fee: Number(document.getElementById("registration_fee").value)

    };

    console.log(participant);

    if(editMode){

        updateParticipant(participant);

    }

    else{

        addParticipant(participant);

    }

});

function addParticipant(participant){

    fetch(`${API}/participants/add/`,{

        method:"POST",

        headers:{

            "Content-Type":"application/json"

        },

        body:JSON.stringify(participant)

    })

    .then(response=>response.json())

    .then(result=>{

        console.log(result);

        alert(result.message);

        form.reset();

        getParticipants();

    });

}

function getParticipants(){

    fetch(`${API}/participants/`)

    .then(response=>response.json())

    .then(data=>{

        console.log(data);

        participantList.innerHTML="";

        let totalFee=0;

        let events=[];

        data.forEach(participant=>{

            totalFee+=Number(participant.registration_fee);

            if(!events.includes(participant.event_name)){

                events.push(participant.event_name);

            }

            participantList.innerHTML+=`

            <tr>

                <td>${participant.participant_id}</td>

                <td>${participant.full_name}</td>

                <td>${participant.email}</td>

                <td>${participant.phone}</td>

                <td>${participant.college}</td>

                <td>${participant.event_name}</td>

                <td>₹${participant.registration_fee}</td>

                <td>

                    <button class="updateBtn"

                    onclick="editParticipant(

                    ${participant.participant_id},

                    '${participant.full_name}',

                    '${participant.email}',

                    '${participant.phone}',

                    '${participant.college}',

                    '${participant.event_name}',

                    ${participant.registration_fee}

                    )">

                    Update

                    </button>

                    <button class="deleteBtn"

                    onclick="deleteParticipant(${participant.participant_id})">

                    Delete

                    </button>

                </td>

            </tr>

            `;

        });

        document.getElementById("totalParticipants").innerHTML=data.length;

        document.getElementById("totalEvents").innerHTML=events.length;

        document.getElementById("totalFees").innerHTML="₹"+totalFee;

    });

}

function editParticipant(id,name,email,phone,college,event,fee){

    document.getElementById("participant_id").value=id;

    document.getElementById("full_name").value=name;

    document.getElementById("email").value=email;

    document.getElementById("phone").value=phone;

    document.getElementById("college").value=college;

    document.getElementById("event_name").value=event;

    document.getElementById("registration_fee").value=fee;

    editMode=true;

    currentParticipant=id;

    button.innerHTML='<i class="fa-solid fa-pen"></i> Update Participant';

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

}

function updateParticipant(participant){

    fetch(`${API}/participants/update/${currentParticipant}/`,{

        method:"PUT",

        headers:{

            "Content-Type":"application/json"

        },

        body:JSON.stringify(participant)

    })

    .then(response=>response.json())

    .then(result=>{

        console.log(result);

        alert(result.message);

        form.reset();

        editMode=false;

        currentParticipant="";

        button.innerHTML='<i class="fa-solid fa-plus"></i> Register Participant';

        getParticipants();

    });

}

function deleteParticipant(id){

    let confirmDelete=confirm("Delete this participant?");

    if(confirmDelete){

        fetch(`${API}/participants/delete/${id}/`,{

            method:"DELETE"

        })

        .then(response=>response.json())

        .then(result=>{

            console.log(result);

            alert(result.message);

            getParticipants();

        });

    }

}

search.addEventListener("keyup",function(){

    let value=this.value.toLowerCase();

    let rows=document.querySelectorAll("#participantList tr");

    rows.forEach(function(row){

        let text=row.innerText.toLowerCase();

        if(text.includes(value)){

            row.style.display="";

        }

        else{

            row.style.display="none";

        }

    });

});