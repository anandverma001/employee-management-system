const API = "http://127.0.0.1:8000";

async function loadEmployees(){

    const response = await fetch(`${API}/employees`);

    const data = await response.json();

    const table = document.getElementById("employeeTable");

    table.innerHTML="";

    data.forEach(emp=>{

        table.innerHTML += `
        <tr>
            <td>${emp.id}</td>
            <td>${emp.name}</td>
            <td>${emp.department}</td>
            <td>${emp.salary}</td>

            <td>
                <button onclick="editEmployee(${emp.id}, '${emp.name}', '${emp.department}', ${emp.salary})">
                    Edit
                </button>

                <button class="delete" onclick="deleteEmployee(${emp.id})">
                    Delete
                </button>
            </td>
        </tr>
        `;

    });

}

async function saveEmployee(){

    const id=document.getElementById("employeeId").value;

    const employee={

        name:document.getElementById("name").value,

        department:document.getElementById("department").value,

        salary:Number(document.getElementById("salary").value)

    };
    if (
    employee.name.trim() === "" ||
    employee.department.trim() === "" ||
    employee.salary <= 0
    ) 
    {
        alert("Please enter valid employee details.");
        return;
    }

    if(id==""){

        await fetch(`${API}/employees`,{

            method:"POST",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify(employee)

        });

    }

    else{

        await fetch(`${API}/employees/${id}`,{

            method:"PUT",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify(employee)

        });

    }

    document.getElementById("employeeId").value="";

    document.getElementById("name").value="";

    document.getElementById("department").value="";

    document.getElementById("salary").value="";

    document.getElementById("saveBtn").innerText="Add Employee";

    loadEmployees();

}
async function deleteEmployee(id){

    await fetch(`${API}/employees/${id}`,{

        method:"DELETE"

    });

    loadEmployees();

}

loadEmployees();

async function searchEmployee(){

    let keyword=document.getElementById("search").value;

    if(keyword==""){

        loadEmployees();

        return;
    }

    const response=await fetch(`${API}/search?keyword=${keyword}`);

    const data=await response.json();

    const table=document.getElementById("employeeTable");

    table.innerHTML="";

    data.forEach(emp=>{

        table.innerHTML+=`
        <tr>

        <td>${emp.id}</td>

        <td>${emp.name}</td>

        <td>${emp.department}</td>

        <td>${emp.salary}</td>

        <td>

            <button onclick="editEmployee(${emp.id},
            '${emp.name}',
            '${emp.department}',
            ${emp.salary})">
            Edit
            </button>

            <button
            class="delete"
            onclick="deleteEmployee(${emp.id})">
            Delete
            </button>

        </td>
        </tr>
        `;

    });

}

function editEmployee(id, name, department, salary) {

    document.getElementById("employeeId").value = id;
    document.getElementById("name").value = name;
    document.getElementById("department").value = department;
    document.getElementById("salary").value = salary;

    document.getElementById("saveBtn").innerText = "Update Employee";
}