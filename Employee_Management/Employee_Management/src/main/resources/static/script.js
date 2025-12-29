const API_URL = "http://localhost:8090/api/employees";

// Load employees when page loads
window.onload = function () {
    loadEmployees();
};

// Fetch all employees
function loadEmployees() {
    fetch(API_URL)
        .then(response => response.json())
        .then(data => {
            const table = document.getElementById("employeeTable");
            table.innerHTML = "";

            data.forEach(emp => {
                table.innerHTML += `
                    <tr>
                        <td>${emp.id}</td>
                        <td>${emp.name}</td>
                        <td>${emp.department}</td>
                        <td>${emp.email}</td>
                        <td>${emp.salary}</td>
                        <td>
                            <button class="action-btn edit-btn" onclick="editEmployee(${emp.id})">Edit</button>
                            <button class="action-btn delete-btn" onclick="deleteEmployee(${emp.id})">Delete</button>
                        </td>
                    </tr>
                `;
            });
        });
}

// Save or Update employee
function saveEmployee() {
    const id = document.getElementById("empId").value;

    const employee = {
        name: document.getElementById("name").value,
        department: document.getElementById("department").value,
        email: document.getElementById("email").value,
        salary: document.getElementById("salary").value
    };

    if (id === "") {
        // CREATE
        fetch(API_URL, {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(employee)
        }).then(() => {
            clearForm();
            loadEmployees();
        });
    } else {
        // UPDATE
        fetch(`${API_URL}/${id}`, {
            method: "PUT",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(employee)
        }).then(() => {
            clearForm();
            loadEmployees();
        });
    }
}

// Edit employee
function editEmployee(id) {
    fetch(`${API_URL}/${id}`)
        .then(response => response.json())
        .then(emp => {
            document.getElementById("empId").value = emp.id;
            document.getElementById("name").value = emp.name;
            document.getElementById("department").value = emp.department;
            document.getElementById("email").value = emp.email;
            document.getElementById("salary").value = emp.salary;
        });
}

// Delete employee
function deleteEmployee(id) {
    if (confirm("Are you sure you want to delete this employee?")) {
        fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        }).then(() => loadEmployees());
    }
}

// Clear form
function clearForm() {
    document.getElementById("empId").value = "";
    document.getElementById("name").value = "";
    document.getElementById("department").value = "";
    document.getElementById("email").value = "";
    document.getElementById("salary").value = "";
}
