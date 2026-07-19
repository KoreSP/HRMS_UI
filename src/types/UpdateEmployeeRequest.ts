export interface UpdateEmployeeRequest {
    employeeId: number;
    employeeCode: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    departmentId: number;
    joiningDate: string;
    isActive: boolean;
}