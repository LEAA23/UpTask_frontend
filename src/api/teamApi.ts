import { isAxiosError } from "axios"
import api from "../lib/axios";
import type { Project, TeamMember, TeamMemberForm } from "../types";
import { TeamMemberSchema, TeamMembersSchema } from "../schemas";



export const findMemberByEmail = async({projectId, formData} : {projectId: Project["_id"], formData : TeamMemberForm}) => {
    try {
        const {data} = await api.post(`/projects/${projectId}/team/find`, formData );
        const response = TeamMemberSchema.safeParse(data);
        if(response.success) {
            return response.data;
        }
    } catch (error) {
        if(isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error);
        }
    }
}

export const addMemberById = async({projectId, id} : {projectId: Project["_id"],id: TeamMember["_id"]}) => {
    try {
        const {data} = await api.post<string>(`/projects/${projectId}/team`, {id});
        return data;
    } catch (error) {
        if(isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error);
        }
    }
}

export const getTeamMembers = async(projectId : Project["_id"]) => {
    try {
        const {data} = await api(`/projects/${projectId}/team`);
        const response = TeamMembersSchema.safeParse(data);
        if(response.success) {
            return response.data;
        }
    } catch (error) {
        if(isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error);
        }
    }
}

export const removeMemberById = async({projectId, memberId} : {projectId: Project["_id"],memberId: TeamMember["_id"]}) => {
    try {
        const {data} = await api.delete<string>(`/projects/${projectId}/team/${memberId}`);
        return data;
    } catch (error) {
        if(isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error);
        }
    }
}