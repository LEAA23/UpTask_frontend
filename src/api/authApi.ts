import { isAxiosError } from "axios";
import type { checkPasswordForm, ConfirmToken, NewPasswordForm, RequestConfirmationCodeForm, ResetPasswordForm, UserLoginForm, UserRegistrationForm } from "../types"
import api from "../lib/axios";
import { UserSchema } from "../schemas";

type AuthAPI = {
    formData: UserRegistrationForm;
}
export const createAccount = async({formData} : Pick<AuthAPI, "formData">) => {
    try {
        const {data} = await api.post<string>("/auth/create-account", formData);
        return data;
    } catch (error) {
        if(isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error);
        }
    }
}

export const confirmAccount = async(token : ConfirmToken) => {
    try {
        const {data} = await api.post<string>("/auth/confirm-account", token);
        return data;
    } catch (error) {
        if(isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error);
        }
    }
}

export const requestConfirmationCode = async(token : RequestConfirmationCodeForm) => {
    try {
        const {data} = await api.post<string>("/auth/request-code", token);
        return data;
    } catch (error) {
        if(isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error);
        }
    }
}

export const authenticateUser = async(formData : UserLoginForm) => {
    try {
        const {data} = await api.post<string>("/auth/login", formData);
        localStorage.setItem("AUTH_TOKEN", data);
    } catch (error) {
        if(isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error);
        }
    }

}

export const forgotPasswordUser = async(formData: ResetPasswordForm) => {
    try {
        const {data} = await api.post<string>("/auth/forgot-password", formData);
        return data;
    } catch (error) {
        if(isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error);
        }
    }
}

export const validateToken = async(token : ConfirmToken) => {
    try {
        console.log(token)
        const {data} = await api.post<string>("/auth/validate-token", token);
        return data;
    } catch (error) {
        if(isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error);
        }
    }
}

export const updatePasswordWithToken = async({formData, token} : {formData: NewPasswordForm, token: ConfirmToken["token"]}) => {
    try {
        const {data} = await api.post<string>(`/auth/update-password/${token}`, formData);
        return data;
    } catch (error) {
        if(isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error);
        }
    }
}

export const getUser = async() => {
    try {
        const {data} = await api("/auth/user");
        const response = UserSchema.safeParse(data);
        if(response.data) {
            return response.data;
        }
    } catch (error) {
        if(isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error);
        }
    }
}

export const checkPassword = async(formData : checkPasswordForm)=> {
    try {
        const {data} = await api.post<string>("/auth/check-password", formData);
        return data;
    } catch (error) {
        if(isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error);
        }
    }
}