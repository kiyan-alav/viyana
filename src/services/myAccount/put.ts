import axiosInstance from "@/utils/axios";
import {CHANGE_PASSWORD} from "@/services/endPoints";

export interface ChangePasswordParams {
    currentPassword: string
    newPassword: string,
    id: string,
}

export const changePassword = async function (data: ChangePasswordParams){
    return await axiosInstance.put(`${CHANGE_PASSWORD}/${data.id}`, {
        currentPassword: data.currentPassword,
        newPassword: data.newPassword
    })
}