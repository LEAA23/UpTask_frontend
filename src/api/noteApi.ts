import { isAxiosError } from "axios"
import api from "../lib/axios";
import type { Note, NoteFormData, Project, Task } from "../types";

type NoteAPIType = {
    projectId: Project["_id"];
    taskId: Task["_id"];
    noteId: Note["_id"];
    formData: NoteFormData;
}

export const createNote = async({projectId, taskId, formData} : Pick<NoteAPIType, "projectId" | "taskId" | "formData">) => {
    try {
        const {data} = await api.post<string>(`/projects/${projectId}/tasks/${taskId}/notes`, formData);
        console.log(data)
        return data;
    } catch (error) {
        if(isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error);
        }
    }
}

export const deleteNote = async({projectId, taskId, noteId} : Pick<NoteAPIType, "projectId" | "taskId" | "noteId">) => {
    try {
        const {data} = await api.delete<string>(`/projects/${projectId}/tasks/${taskId}/notes/${noteId}`);
        return data;
    } catch (error) {
        if(isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error);
        }
    }
}