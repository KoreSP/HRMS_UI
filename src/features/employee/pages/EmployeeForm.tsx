import { useState } from "react";
import { createEmployee } from "../services/employeeService";

const EmployeeForm = () => {

    const [employee, setEmployee] = useState({
        employeeCode: "",
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        departmentId: 1,
        roleId: 1,
        joiningDate: ""
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {

        setEmployee({
            ...employee,
            [e.target.name]: e.target.value
        });

    };

    const handleSubmit = async (e: React.FormEvent) => {

        e.preventDefault();

        console.log(employee);

        await createEmployee(employee);

        alert("Employee Created");

    };

    return (

        <div className="bg-white rounded-xl shadow p-6">

            <h2 className="text-2xl font-bold mb-6">

                Add Employee

            </h2>

            <form onSubmit={handleSubmit}>

                <div className="grid grid-cols-2 gap-5">

                    <input
                        name="employeeCode"
                        placeholder="Employee Code"
                        className="border p-3 rounded-lg"
                        onChange={handleChange}
                    />

                    <input
                        name="firstName"
                        placeholder="First Name"
                        className="border p-3 rounded-lg"
                        onChange={handleChange}
                    />

                    <input
                        name="lastName"
                        placeholder="Last Name"
                        className="border p-3 rounded-lg"
                        onChange={handleChange}
                    />

                    <input
                        name="email"
                        placeholder="Email"
                        className="border p-3 rounded-lg"
                        onChange={handleChange}
                    />

                    <input
                        name="phone"
                        placeholder="Phone"
                        className="border p-3 rounded-lg"
                        onChange={handleChange}
                    />

                    <input
                        name="joiningDate"
                        type="date"
                        className="border p-3 rounded-lg"
                        onChange={handleChange}
                    />

                </div>

                <button
                    type="submit"
                    className="bg-blue-600 text-white px-6 py-3 rounded-lg mt-6">

                    Save Employee

                </button>

            </form>

        </div>

    );
};

export default EmployeeForm;