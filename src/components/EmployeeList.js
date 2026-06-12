import React, { useEffect, useState } from "react";
import EmployeeService from "../services/EmployeeService";

function EmployeeList() {

    const [employees, setEmployees] = useState([]);

    useEffect(() => {
        loadEmployees();
    }, []);

    const loadEmployees = () => {

        EmployeeService.getAllEmployees()
            .then((response) => {
                setEmployees(response.data);
            })
            .catch(error => {
                console.log(error);
            });
    };

    const deleteEmployee = (id) => {

        EmployeeService.deleteEmployee(id)
            .then(() => {
                loadEmployees();
            })
            .catch(error => {
                console.log(error);
            });
    };

    return (

        <div className="container mt-4">

            <h2>Employee List</h2>

            <table className="table table-bordered">

                <thead>

                    <tr>
                        <th>ID</th>
                        <th>First Name</th>
                        <th>Last Name</th>
                        <th>Email</th>
                        <th>Action</th>
                    </tr>

                </thead>

                <tbody>

                    {
                        employees.map(employee => (

                            <tr key={employee.id}>

                                <td>{employee.id}</td>

                                <td>{employee.firstName}</td>

                                <td>{employee.lastName}</td>

                                <td>{employee.email}</td>

                                <td>

                                    <button
                                        className="btn btn-danger"
                                        onClick={() => deleteEmployee(employee.id)}
                                    >
                                        Delete
                                    </button>

                                </td>

                            </tr>
                        ))
                    }

                </tbody>

            </table>

        </div>
    );
}

export default EmployeeList;