import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  getBannerList,
  getCategoryList,
  getCommentList,
  getDashboardData,
  getMessageList,
  getProductList,
  getSingleProduct,
  getUserList,
  getUserOrdersList,
} from "@/services/admin/get";
import {
  BannerItem,
  CategoryData,
  CommentData,
  DashboardData,
  EditFormDataToServerParam,
  MessageData,
  ProductData,
  ProductItem,
  UserData,
  UserOrderData,
} from "@/redux/slice/types/adminSlice.types";
import {
  deleteBanner,
  deleteCategory,
  deleteMessage,
  deleteProduct,
} from "@/services/admin/delete";
import { toast } from "react-toastify";
import { TOAST_OPTIONS } from "@/utils/Toast";
import {
  createNewBanner,
  createNewCategory,
  createNewProduct,
} from "@/services/admin/post";
import {
  acceptComment,
  editCategory,
  editProduct,
  rejectComment,
} from "@/services/admin/patch";
import { banUser, orderStatus } from "@/services/admin/put";
// import { editBanner } from "@/services/admin/patch";

// -------------------- START DASHBOARD --------------------
export const getDashboardDataFromServer = createAsyncThunk(
  "admin/getDashboardDataFromServer",
  async () => {
    const response = await getDashboardData();
    if (response.status === 200) {
      return response.data.data;
    }
  }
);
// -------------------- END DASHBOARD --------------------

// -------------------- START USER --------------------
export const getUserListFromServer = createAsyncThunk(
  "admin/getUserListFromServer",
  async (params?: { page?: number; limit?: number }) => {
    const response = await getUserList(params);
    if (response.status === 200) {
      return response.data;
    }
  }
);

export const getUserOrdersListFromServer = createAsyncThunk(
  "admin/getUserOrdersListFromServer",
  async ({
    id,
    params,
  }: {
    id: string;
    params?: { page?: number; limit?: number };
  }) => {
    const response = await getUserOrdersList({ id, params });
    if (response.status === 200) {
      return response.data;
    }
  }
);

export const banUserToServer = createAsyncThunk(
  "admin/banUserToServer",
  async (id: string, { dispatch }) => {
    const response = await banUser(id);
    if (response.status === 200) {
      toast.success(response.data.message, TOAST_OPTIONS);
      dispatch(getUserListFromServer());
    }
  }
);

export const orderStatusToServer = createAsyncThunk(
  "admin/orderStatusToServer",
  async (
    {
      id,
      status,
      userId,
    }: {
      id: string;
      status: string;
      userId: string;
    },
    { dispatch }
  ) => {
    const response = await orderStatus({ id, status });
    if (response.status === 200) {
      toast.success(response.data.message, TOAST_OPTIONS);
      dispatch(getUserOrdersListFromServer({ id: userId }));
    }
  }
);

// -------------------- END USER --------------------

// -------------------- START PRODUCT --------------------
export const getProductListFromServer = createAsyncThunk(
  "admin/getProductListFromServer",
  async (params?: { page?: number; limit?: number }) => {
    const response = await getProductList(params);
    if (response.status === 200) {
      return response.data;
    }
  }
);

export const getSingleProductFromServer = createAsyncThunk(
  "admin/getSingleProductFromServer",
  async (id: string) => {
    const response = await getSingleProduct(id);
    if (response.status === 200) {
      return response.data.data;
    }
  }
);

export const postNewCProductToServer = createAsyncThunk(
  "admin/postNewCProductToServer",
  async (data: FormData, { dispatch }) => {
    const response = await createNewProduct(data);
    if (response.status === 201) {
      toast.success(response.data.message, TOAST_OPTIONS);
      dispatch(getProductListFromServer());
    }
  }
);

export const deleteProductOfServer = createAsyncThunk(
  "admin/deleteCProductOfServer",
  async (id: string, { dispatch }) => {
    const response = await deleteProduct(id);
    if (response.status === 200) {
      toast.success(response.data.message, TOAST_OPTIONS);
      dispatch(getProductListFromServer());
    }
  }
);

export const editProductToServer = createAsyncThunk(
  "admin/editCProductToServer",
  async ({ id, data }: EditFormDataToServerParam, { dispatch }) => {
    const response = await editProduct(id, data);
    if (response.status === 200) {
      toast.success(response.data.message, TOAST_OPTIONS);
      dispatch(getSingleProductFromServer(id));
    }
  }
);

// -------------------- END PRODUCT --------------------

// -------------------- START CATEGORY --------------------
export const getCategoryListFromServer = createAsyncThunk(
  "admin/getCategoryListFromServer",
  async (params?: { page?: number; limit?: number }) => {
    const response = await getCategoryList(params);
    if (response.status === 200) {
      return response.data;
    }
  }
);

export const postNewCategoryToServer = createAsyncThunk(
  "admin/postNewBannerToServer",
  async (data: FormData, { dispatch }) => {
    const response = await createNewCategory(data);
    if (response.status === 201) {
      toast.success(response.data.message, TOAST_OPTIONS);
      dispatch(getCategoryListFromServer());
    }
  }
);

export const deleteCategoryOfServer = createAsyncThunk(
  "admin/deleteCategoryOfServer",
  async (id: string, { dispatch }) => {
    const response = await deleteCategory(id);
    if (response.status === 200) {
      toast.success(response.data.message, TOAST_OPTIONS);
      dispatch(getCategoryListFromServer());
    }
  }
);

export const editCategoryToServer = createAsyncThunk(
  "admin/editCategoryToServer",
  async ({ id, data }: EditFormDataToServerParam, { dispatch }) => {
    const response = await editCategory(id, data);
    if (response.status === 200) {
      toast.success(response.data.message, TOAST_OPTIONS);
      dispatch(getCategoryListFromServer());
    }
  }
);

// -------------------- END CATEGORY --------------------

// -------------------- START COMMENT --------------------
export const getCommentListFromServer = createAsyncThunk(
  "admin/getCommentListFromServer",
  async (params?: { page?: number; limit?: number }) => {
    const response = await getCommentList(params);
    if (response.status === 200) {
      return response.data;
    }
  }
);

export const acceptCommentToServer = createAsyncThunk(
  "admin/acceptCommentToServer",
  async (id: string, { dispatch }) => {
    const response = await acceptComment(id);
    if (response.status === 200) {
      toast.success(response.data.message, TOAST_OPTIONS);
      dispatch(getCommentListFromServer());
    }
  }
);

export const rejectCommentToServer = createAsyncThunk(
  "admin/rejectCommentToServer",
  async (id: string, { dispatch }) => {
    const response = await rejectComment(id);
    if (response.status === 200) {
      toast.success(response.data.message, TOAST_OPTIONS);
      dispatch(getCommentListFromServer());
    }
  }
);

// -------------------- END COMMENT --------------------

// -------------------- START BANNER --------------------
export const getBannerListFromServer = createAsyncThunk(
  "admin/getBannerListFromServer",
  async () => {
    const response = await getBannerList();
    if (response.status === 200) {
      return response.data.data;
    }
  }
);

export const postNewBannerToServer = createAsyncThunk(
  "admin/postNewBannerToServer",
  async (data: FormData, { dispatch }) => {
    const response = await createNewBanner(data);
    if (response.status === 201) {
      toast.success(response.data.message, TOAST_OPTIONS);
      dispatch(getBannerListFromServer());
    }
  }
);

export const deleteBannerOfServer = createAsyncThunk(
  "admin/deleteBannerOfServer",
  async (id: string, { dispatch }) => {
    const response = await deleteBanner(id);
    if (response.status === 200) {
      toast.success(response.data.message, TOAST_OPTIONS);
      dispatch(getBannerListFromServer());
    }
  }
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
  async (params?: { page?: number; limit?: number }) => {
    const response = await getMessageList(params);
    if (response.status === 200) {
      return response.data;
    }
  }
);

export const deleteMessageOfServer = createAsyncThunk(
  "admin/deleteMessageOfServer",
  async (id: string, { dispatch }) => {
    const response = await deleteMessage(id);
    if (response.status === 200) {
      toast.success(response.data.message, TOAST_OPTIONS);
      dispatch(getMessageListFromServer());
    }
  }
);

// -------------------- END MESSAGE --------------------

interface InitialState {
  messageList: MessageData | null;
  bannerList: BannerItem[];
  categoryList: CategoryData | null;
  productList: ProductData | null;
  singleProduct: ProductItem | null;
  commentList: CommentData | null;
  dashboardData: DashboardData | null;
  userList: UserData | null;
  userOrderList: UserOrderData | null;
}

const initialState: InitialState = {
  messageList: null,
  bannerList: [],
  categoryList: null,
  productList: null,
  singleProduct: null,
  commentList: null,
  dashboardData: null,
  userList: null,
  userOrderList: null,
};

const adminSlice = createSlice({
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
      })
      .addCase(getCategoryListFromServer.fulfilled, (state, action) => {
        state.categoryList = action.payload;
      })
      .addCase(getProductListFromServer.fulfilled, (state, action) => {
        state.productList = action.payload;
      })
      .addCase(getSingleProductFromServer.fulfilled, (state, action) => {
        state.singleProduct = action.payload;
      })
      .addCase(getCommentListFromServer.fulfilled, (state, action) => {
        state.commentList = action.payload;
      })
      .addCase(getDashboardDataFromServer.fulfilled, (state, action) => {
        state.dashboardData = action.payload;
      })
      .addCase(getUserListFromServer.fulfilled, (state, action) => {
        state.userList = action.payload;
      })
      .addCase(getUserOrdersListFromServer.fulfilled, (state, action) => {
        state.userOrderList = action.payload;
      });
  },
});

export default adminSlice.reducer;
