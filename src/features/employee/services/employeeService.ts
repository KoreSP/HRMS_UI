import employeeApi from "../../../api/employeeApi";
import type { CreateEmployeeRequest } from "../../../types/CreateEmployeeRequest";

export const getEmployees = async () => {

    const response = await employeeApi.get("/Employee");

    return response.data;

};

// export const createEmployee = async (employee: any) => {
//     const response = await employeeApi.post("/Employee", employee);
//     return response.data;
// };

export const createEmployee = async (request: CreateEmployeeRequest) => {

    await employeeApi.post("/Employee", request);

};