import { useEffect, useState } from "react";
import type { Employee } from "../../../types/Employee";

type Props = {
    isOpen: boolean;
    onClose: () => void;
    onSave: (employee: Employee) => Promise<void>;
    employeeData?: Employee;
    mode?: "create" | "edit";
};

const initialEmployee: Employee = {
    employeeId: 0,
    employeeCode: "",
    firstName: "",
    lastName: "",
    fullName: "",
    email: "",
    phone: "",
    departmentId: 1,
    departmentName: "",
    joiningDate: "",
    isActive: true
};

const EmployeeModal = ({
    isOpen,
    onClose,
    onSave,
    employeeData,
    mode = "create"
}: Props) => {

    const [employee, setEmployee] = useState<Employee>(initialEmployee);

    useEffect(() => {

        if (mode === "edit" && employeeData) {
            setEmployee(employeeData);
        } else {
            setEmployee(initialEmployee);
        }

    }, [employeeData, mode, isOpen]);

    if (!isOpen) return null;

    const handleSave = async () => {

        await onSave(employee);

        setEmployee(initialEmployee);

        onClose();
    };

    return (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center">

            <div className="bg-white rounded-xl p-8 w-[650px]">

                <div className="flex justify-between items-center mb-6">

                    <h2 className="text-2xl font-bold">
                        {mode === "edit" ? "Edit Employee" : "Add Employee"}
                    </h2>

                    <button
                        onClick={onClose}
                        className="text-xl"
                    >
                        ✖
                    </button>

                </div>

                <div className="grid grid-cols-2 gap-5">

                    <input
                        value={employee.employeeCode}
                        onChange={(e) =>
                            setEmployee({
                                ...employee,
                                employeeCode: e.target.value
                            })
                        }
                        className="border rounded-lg p-3"
                        placeholder="Employee Code"
                    />

                    <input
                        value={employee.firstName}
                        onChange={(e) =>
                            setEmployee({
                                ...employee,
                                firstName: e.target.value
                            })
                        }
                        className="border rounded-lg p-3"
                        placeholder="First Name"
                    />

                    <input
                        value={employee.lastName}
                        onChange={(e) =>
                            setEmployee({
                                ...employee,
                                lastName: e.target.value
                            })
                        }
                        className="border rounded-lg p-3"
                        placeholder="Last Name"
                    />

                    <input
                        value={employee.email}
                        onChange={(e) =>
                            setEmployee({
                                ...employee,
                                email: e.target.value
                            })
                        }
                        className="border rounded-lg p-3"
                        placeholder="Email"
                    />

                    <input
                        value={employee.phone}
                        onChange={(e) =>
                            setEmployee({
                                ...employee,
                                phone: e.target.value
                            })
                        }
                        className="border rounded-lg p-3"
                        placeholder="Phone"
                    />

                    <input
                        type="date"
                        value={employee.joiningDate}
                        onChange={(e) =>
                            setEmployee({
                                ...employee,
                                joiningDate: e.target.value
                            })
                        }
                        className="border rounded-lg p-3"
                    />

                </div>

                <div className="flex justify-end gap-3 mt-8">

                    <button
                        onClick={onClose}
                        className="border px-5 py-2 rounded-lg hover:bg-gray-100"
                    >
                        Cancel
                    </button>

                    <button
                        onClick={handleSave}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg"
                    >
                        {mode === "edit" ? "Update" : "Save"}
                    </button>

                </div>

            </div>

        </div>
    );
};

export default EmployeeModal;