import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import {getMessageList} from "@/services/admin/get";
import {MessageList} from "@/redux/slice/types/adminSlice.types";
import {deleteMessage} from "@/services/admin/delete";
import {toast} from "react-toastify";
import {TOAST_OPTIONS} from "@/utils/Toast";

export const getMessageListFromServer = createAsyncThunk("admin/getMessageListFromServer", async () => {
    const response = await getMessageList()
    if (response.status === 200) {
        return response.data.data
    }
})

export const deleteMessageOfServer = createAsyncThunk("admin/deleteMessageOfServer", async (id: string, {dispatch}) => {
    const response = await deleteMessage(id)
    if(response.status === 200){
        toast.success(response.data.message, TOAST_OPTIONS)
        dispatch(getMessageListFromServer())
    }
})

interface InitialState {
    messageList: MessageList[]
}

const initialState: InitialState = {
    messageList: []
}

const slice = createSlice({
    name: "admin",
    initialState,
    reducers: {},

    extraReducers: (builder) => {
        builder
            .addCase(getMessageListFromServer.fulfilled, (state, action) => {
                state.messageList = action.payload
            })
    }
})

export default slice.reducer