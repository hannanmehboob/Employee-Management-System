import React, { useState } from "react";
import EmployeeService from "../services/EmployeeService";

function AddEmployee() {

    const [employee, setEmployee] = useState({
        firstName: "",
        lastName: "",
        email: ""
    });

    const handleChange = (e) => {

        const { name, value } = e.target;

        setEmployee({
            ...employee,
            [name]: value
        });
    };

    const saveEmployee = (e) => {

        e.preventDefault();

        EmployeeService.addEmployee(employee)
            .then(() => {

                alert("Employee Added Successfully");

                setEmployee({
                    firstName: "",
                    lastName: "",
                    email: ""
                });
            })
            .catch(error => {
                console.log(error);
            });
    };

    return (

        <div className="container mt-4">

            <h2>Add Employee</h2>

            <form>

                <input
                    type="text"
                    name="firstName"
                    placeholder="First Name"
                    className="form-control mb-2"
                    value={employee.firstName}
                    onChange={handleChange}
                />

                <input
                    type="text"
                    name="lastName"
                    placeholder="Last Name"
                    className="form-control mb-2"
                    value={employee.lastName}
                    onChange={handleChange}
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    className="form-control mb-2"
                    value={employee.email}
                    onChange={handleChange}
                />

                <button
                    className="btn btn-primary"
                    onClick={saveEmployee}
                >
                    Save Employee
                </button>

            </form>

        </div>
    );
}

export default AddEmployee;