import employeeApi from "../../../api/employeeApi";
import type { CreateEmployeeRequest } from "../../../types/CreateEmployeeRequest";
import type { UpdateEmployeeRequest } from "../../../types/UpdateEmployeeRequest";

export const getEmployees = async () => {

    const response = await employeeApi.get("/Employee");

    return response.data;

};

export const createEmployee = async (request: CreateEmployeeRequest) => {

    await employeeApi.post("/Employee", request);

};

export const updateEmployee = async (request: UpdateEmployeeRequest) => {

    await employeeApi.put("/Employee", request);

};