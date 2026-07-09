import { useEffect, useState } from "react";
import EmployeeTable from "../components/EmployeeTable";
import EmployeeModal from "../components/EmployeeModal";

import type { Employee } from "../../../types/Employee";
import type { CreateEmployeeRequest } from "../../../types/CreateEmployeeRequest";

import {
    createEmployee,
    getEmployees
} from "../services/employeeService";

const EmployeeList = () => {

    const [employees, setEmployees] = useState<Employee[]>([]);
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        loadEmployees();
    }, []);

    const loadEmployees = async () => {
        try {

            const data = await getEmployees();

            setEmployees(data);

        } catch (error) {

            console.error("Failed to load employees", error);

        }
    };

    const handleCreateEmployee = async (
        employee: CreateEmployeeRequest
    ) => {

        try {

            await createEmployee(employee);

            await loadEmployees();

            setIsOpen(false);

        } catch (error) {

            console.error("Failed to create employee", error);

        }
    };

    return (
        <div>

            {/* Header */}

            <div className="flex items-center justify-between mb-6">

                <div>

                    <h1 className="text-3xl font-bold">
                        Employees
                    </h1>

                    <p className="text-gray-500 mt-1">
                        Manage employee information
                    </p>

                </div>

                <button
                    onClick={() => setIsOpen(true)}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg shadow"
                >
                    + Add Employee
                </button>

            </div>

            {/* Search */}

            <div className="bg-white rounded-xl shadow p-5 mb-6">

                <div className="flex gap-4">

                    <input
                        placeholder="Search employee..."
                        className="flex-1 border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                    />

                    <button
                        className="bg-blue-600 hover:bg-blue-700 text-white px-6 rounded-lg"
                    >
                        Search
                    </button>

                    <select className="border rounded-lg px-4">
                        <option>All Departments</option>
                    </select>

                    <select className="border rounded-lg px-4">
                        <option>All Status</option>
                    </select>

                </div>

            </div>

            {/* Employee Table */}

            <EmployeeTable employees={employees} />

            {/* Employee Modal */}

            <EmployeeModal
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
                onSave={handleCreateEmployee}
            />

        </div>
    );
};

export default EmployeeList;