import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import {getMe, getRefreshToken} from "@/services/main/get";
import {
    loginUser,
    LoginUser,
    logoutUser,
    registerNewUser,
    RegisterUser,
} from "@/services/main/post";
import {TOAST_OPTIONS} from "@/utils/Toast";
import {toast} from "react-toastify";
import {UserInfo} from "./types/authSlice.types";

export const loginUserToServer = createAsyncThunk(
    "auth/loginUserToServer",
    async (data: LoginUser) => {
        const response = await loginUser(data);
        if (response.status === 200) {
            toast.success("با موفقیت وارد شدید", TOAST_OPTIONS);
            return response.status;
        }
    }
);

export const logoutUserToServer = createAsyncThunk(
    "auth/logoutUserToServer",
    async () => {
        const response = await logoutUser();
        if (response.status === 200) {
            toast.success("با موفقیت خارج شدید", TOAST_OPTIONS);
            return response.status;
        }
    }
);

export const getMeFromServer = createAsyncThunk(
    "auth/getMeFromServer",
    async () => {
        const response = await getMe();
        if (response.status === 200) {
            return response.data.data;
        }
    }
);

export const getRefreshTokenFromServer = createAsyncThunk(
    "auth/getRefreshTokenFromServer",
    async () => {
        const response = await getRefreshToken();
        if (response.status === 201) {
            return response;
        }
    }
);

export const registerNewUserToServer = createAsyncThunk(
    "auth/registerNewUserToServer",
    async (data: RegisterUser) => {
        const response = await registerNewUser(data);
        if (response.status === 201) {
            toast.success("ثبت نام با موفقیت انجام شد", TOAST_OPTIONS);
            return response.status;
        }
    }
);

interface InitialState {
    userInfo: UserInfo | undefined;
}

const initialState: InitialState = {
    userInfo: undefined,
};

const slice = createSlice({
    name: "auth",
    initialState,
    reducers: {},

    extraReducers: (builder) => {
        builder
            .addCase(getMeFromServer.fulfilled, (state, action) => {
                state.userInfo = action.payload;
            })
            .addCase(logoutUserToServer.fulfilled, (state) => {
                state.userInfo = undefined;
            });
    },
});

export default slice.reducer;
