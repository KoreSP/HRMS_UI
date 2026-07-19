import { useEffect, useState } from "react";
import EmployeeTable from "../components/EmployeeTable";
import EmployeeModal from "../components/EmployeeModal";

import type { Employee } from "../../../types/Employee";
import type { CreateEmployeeRequest } from "../../../types/CreateEmployeeRequest";

import {
    createEmployee,
    getEmployees,
    updateEmployee
} from "../services/employeeService";

const EmployeeList = () => {

    const [employees, setEmployees] = useState<Employee[]>([]);
    const [isOpen, setIsOpen] = useState(false);

    const [mode, setMode] = useState<"create" | "edit">("create");

    const [selectedEmployee, setSelectedEmployee] =
        useState<Employee | undefined>(undefined);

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

    const handleEdit = (employee: Employee) => {

        setSelectedEmployee(employee);

        setMode("edit");

        setIsOpen(true);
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
                    onClick={() => {

                        setSelectedEmployee(undefined);

                        setMode("create");

                        setIsOpen(true);

                    }}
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

            <EmployeeTable
                employees={employees}
                onEdit={handleEdit}
            />

            <EmployeeModal
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
                mode={mode}
                employeeData={selectedEmployee}
                onSave={async (employee) => {

                    if (mode === "create") {

                        const request: CreateEmployeeRequest = {
                            employeeCode: employee.employeeCode,
                            firstName: employee.firstName,
                            lastName: employee.lastName,
                            email: employee.email,
                            phone: employee.phone,
                            departmentId: employee.departmentId,
                            roleId: 1,
                            joiningDate: employee.joiningDate
                        };

                        await createEmployee(request);

                    } else {

                        await updateEmployee({
                            employeeId: employee.employeeId,
                            employeeCode: employee.employeeCode,
                            firstName: employee.firstName,
                            lastName: employee.lastName,
                            email: employee.email,
                            phone: employee.phone,
                            departmentId: employee.departmentId,
                            joiningDate: employee.joiningDate,
                            isActive: employee.isActive
                        });

                    }

                    await loadEmployees();

                    setIsOpen(false);

                }}
            />

        </div>
    );
};

export default EmployeeList;