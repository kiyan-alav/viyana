import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { getBannerList, getMessageList } from "@/services/admin/get";
import { BannerList, MessageList } from "@/redux/slice/types/adminSlice.types";
import { deleteBanner, deleteMessage } from "@/services/admin/delete";
import { toast } from "react-toastify";
import { TOAST_OPTIONS } from "@/utils/Toast";
import { createNewBanner } from "@/services/admin/post";
// import { editBanner } from "@/services/admin/patch";

// -------------------- START BANNER --------------------
export const getBannerListFromServer = createAsyncThunk(
  "admin/getBannerListFromServer",
  async () => {
    const response = await getBannerList();
    if (response.status === 200) {
      return response.data.data;
    }
  },
);

export const postNewBannerToServer = createAsyncThunk(
  "admin/postNewBannerToServer",
  async (data: FormData, { dispatch }) => {
    const response = await createNewBanner(data);
    if (response.status === 201) {
      toast.success(response.data.message, TOAST_OPTIONS);
      dispatch(getBannerListFromServer());
    }
  },
);

export const deleteBannerOfServer = createAsyncThunk(
  "admin/deleteBannerOfServer",
  async (id: string, { dispatch }) => {
    const response = await deleteBanner(id);
    if (response.status === 200) {
      toast.success(response.data.message, TOAST_OPTIONS);
      dispatch(getBannerListFromServer());
    }
  },
);

// export const editBannerToServer = createAsyncThunk(
//   "admin/editBannerToServer",
//   async ({ id, data }: EditBannerToServerParam, { dispatch }) => {
//     const response = await editBanner(id, data);
//     if (response.status === 200) {
//       toast.success(response.data.message, TOAST_OPTIONS);
//       dispatch(getBannerListFromServer());
//     }
//   },
// );

// -------------------- END BANNER --------------------

// -------------------- START MESSAGE --------------------
export const getMessageListFromServer = createAsyncThunk(
  "admin/getMessageListFromServer",
  async () => {
    const response = await getMessageList();
    if (response.status === 200) {
      return response.data.data;
    }
  },
);

export const deleteMessageOfServer = createAsyncThunk(
  "admin/deleteMessageOfServer",
  async (id: string, { dispatch }) => {
    const response = await deleteMessage(id);
    if (response.status === 200) {
      toast.success(response.data.message, TOAST_OPTIONS);
      dispatch(getMessageListFromServer());
    }
  },
);

// -------------------- END MESSAGE --------------------

interface InitialState {
  messageList: MessageList[];
  bannerList: BannerList[];
}

const initialState: InitialState = {
  messageList: [],
  bannerList: [],
};

const slice = createSlice({
  name: "admin",
  initialState,
  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(getMessageListFromServer.fulfilled, (state, action) => {
        state.messageList = action.payload;
      })
      .addCase(getBannerListFromServer.fulfilled, (state, action) => {
        state.bannerList = action.payload;
      });
  },
});

export default slice.reducer;
