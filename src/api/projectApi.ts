import type { Project, ProjectFormData } from "../types";
import api from "../lib/axios";
import { isAxiosError } from "axios";
import { DashboardProjectsSchema, EditProjectSchema, ProjectSchema } from "../schemas";


export const createProject = async(dataProject : ProjectFormData) => {
    try {
        const { data } = await api.post("/projects", dataProject);
        return data;
    } catch (error) {
        if(isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error);
        }
    }
}

export const getProjects = async() => {
    try {

        //Mandamos la peticion GET con los heders de AUthorization y el token para poder verificarlo en el backend
        const  {data}  = await api("/projects");
        const response = DashboardProjectsSchema.safeParse(data.projects);
        if(response.success) {
            return response.data;
        }
    } catch (error) {
        if(isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error);
        }
    }
}

export const getProjectById = async(id : Project["_id"]) => {
    try {
        const { data } = await api(`/projects/${id}`);
        const response = EditProjectSchema.safeParse(data.project);
        if(response.success) {
            return response.data;
        }
    } catch (error) {
        if(isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error);
        }
    }
}


export const getFullProject = async(id : Project["_id"]) => {
    try {
        const { data } = await api(`/projects/${id}`);
        const response = ProjectSchema.safeParse(data.project);
        console.log(response)
        if(response.success) {
            return response.data;
        }
    } catch (error) {
        if(isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error);
        }
    }
}

type ProjectAPIType = {
    formData: ProjectFormData;
    projectId: Project["_id"];
}

export const updateProject = async( {formData, projectId } : ProjectAPIType) => {
    try {
        const {data} = await api.put<string>(`/projects/${projectId}`, formData);
        return data;
    } catch (error) {
        if(isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error);
        }
    }
}

export const deleteProject = async(id: Project["_id"]) => {
    try {
        const { data } = await api.delete<string>(`/projects/${id}`);
        return data
    } catch (error) {
        if(isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error);
        }
    }
}