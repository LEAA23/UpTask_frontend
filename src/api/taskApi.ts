import { isAxiosError } from "axios";
import api from "../lib/axios";
import type { Project, Task, TaskFormData } from "../types";
import { TaskSchema } from "../schemas";

type TaskAPI = {
    formData: TaskFormData;
    status: Task["status"];
    projectId: Project["_id"];
    taskId: Task["_id"];
}

export const createTask = async({formData, projectId} : Pick<TaskAPI, "formData" | "projectId">) => {
    
    try {
        const {data} = await api.post<string>(`/projects/${projectId}/tasks`, formData);
        return data;
    } catch (error) {
        if(isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error);
        }
    }
}

export const getTaskById = async({projectId, taskId} : Pick<TaskAPI, "projectId" | "taskId">) => {
    try {
        const {data} = await api(`/projects/${projectId}/tasks/${taskId}`);
        console.log(data)
        const response = TaskSchema.safeParse(data);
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

export const updateTask = async({projectId, taskId, formData } : Pick<TaskAPI, "projectId" | "taskId" | "formData">) => {
    try {
        const data = await api.put<string>(`/projects/${projectId}/tasks/${taskId}`, formData);
        return data;
    } catch (error) {
        if(isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error);
        }
    }
}

export const deleteTask = async({projectId, taskId} : Pick<TaskAPI, "projectId" | "taskId">) => {
    try {
        const {data} = await api.delete<string>(`/projects/${projectId}/tasks/${taskId}`);
        return data;
    } catch (error) {
        if(isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error);
        }
    }
}

export const updateTaskStatus = async({projectId, taskId, status} : Pick<TaskAPI, "projectId" | "taskId" | "status">) => {
    try {
        const {data} = await api.post<string>(`/projects/${projectId}/tasks/${taskId}/status`, {status});
        return data;
    } catch (error) {
        if(isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error);
        }
    }

}