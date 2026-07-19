import type { Employee } from "../../../types/Employee";

type Props = {
    employees: Employee[];
    onEdit: (employee: Employee) => void;
};

const EmployeeTable = ({ employees, onEdit }: Props) => {
    return (
        <div className="bg-white rounded-xl shadow overflow-hidden">

            <table className="w-full">

                <thead className="bg-slate-100">

                    <tr>

                        <th className="text-left px-6 py-4">Employee Code</th>

                        <th className="text-left px-6 py-4">Name</th>

                        <th className="text-left px-6 py-4">Department</th>

                        <th className="text-left px-6 py-4">Email</th>

                        <th className="text-left px-6 py-4">Status</th>

                        <th className="text-center px-6 py-4">Action</th>

                    </tr>

                </thead>

                <tbody>

                    {employees.map((employee) => (

                        <tr
                            key={employee.employeeId}
                            className="border-b hover:bg-slate-50 transition"
                        >

                            <td className="px-6 py-4 font-medium">
                                {employee.employeeCode}
                            </td>

                            <td className="px-6 py-4">
                                {employee.fullName}
                            </td>

                            <td className="px-6 py-4">
                                {employee.departmentName}
                            </td>

                            <td className="px-6 py-4">
                                {employee.email}
                            </td>

                            <td className="px-6 py-4">

                                <span
                                    className={`px-3 py-1 rounded-full text-sm font-medium ${
                                        employee.isActive
                                            ? "bg-green-100 text-green-700"
                                            : "bg-red-100 text-red-700"
                                    }`}
                                >
                                    {employee.isActive ? "Active" : "Inactive"}
                                </span>

                            </td>

                            <td className="px-6 py-4">

                                <div className="flex gap-2">

                                    <button
                                        onClick={() => onEdit(employee)}
                                        className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-md text-sm"
                                    >
                                        Edit
                                    </button>

                                    <button
                                        className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-md text-sm"
                                    >
                                        Delete
                                    </button>

                                </div>

                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>
    );
};

export default EmployeeTable;