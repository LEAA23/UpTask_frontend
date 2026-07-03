import { isAxiosError } from "axios"
import api from "../lib/axios";
import type { UpdateCurrentUserPasswordForm, UserProfileForm } from "../types";


export const updateProfile = async(formData:UserProfileForm) => {
    try {
        const {data} = await api.put<string>("/auth/profile", formData);
        return data;
    } catch (error) {
        if(isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error);
        }
    }
}

export const updatePassword = async(formData : UpdateCurrentUserPasswordForm) => {
    try {
        const {data} = await api.post<string>("/auth/profile/password", formData);
        console.log(data)
        return data;
    } catch (error) {
        if(isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error);
        }
    }
}