import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
    ApplyOrder,
    applyOrder,
    SendComment,
    sendComment,
    sendMessage,
    SendMessage,
} from "@/services/main/post";
import { toast } from "react-toastify";
import { TOAST_OPTIONS } from "@/utils/Toast";
import {
  getBannerList,
  getCategoryList,
  getInitialData,
  getProductDetails,
  getProductList,
  getSingleCategory,
} from "@/services/main/get";
import {
  BannerItem,
  CategoryItem,
  InitialData,
  ProductDataCollection,
  ProductDetails,
} from "./types/mainSlice.types";

export const sendMessageToServer = createAsyncThunk(
  "main/sendMessageToServer",
  async (data: SendMessage) => {
    const response = await sendMessage(data);
    if (response.status === 201) {
      toast.success(response.data.message, TOAST_OPTIONS);
      return response.status;
    }
  }
);

export const sendCommentToServer = createAsyncThunk(
  "main/sendCommentToServer",
  async (data: SendComment) => {
    const response = await sendComment(data);
    if (response.status === 201) {
      toast.success(response.data.message, TOAST_OPTIONS);
      return response.status;
    }
  }
);

export const getBannerListFromServer = createAsyncThunk(
  "main/getBannerListFromServer",
  async () => {
    const response = await getBannerList();
    if (response.status === 200) {
      return response.data.data;
    }
  }
);

export const getCategoryListFromServer = createAsyncThunk(
  "main/getCategoryListFromServer",
  async () => {
    const response = await getCategoryList();
    if (response.status === 200) {
      return response.data.data;
    }
  }
);

export const getSingleCategoryFromServer = createAsyncThunk(
  "main/getSingleCategoryFromServer",
  async (id: string) => {
    const response = await getSingleCategory(id);
    if (response.status === 200) {
      return response.data.data;
    }
  }
);

export const getInitialDataFromServer = createAsyncThunk(
  "main/getInitialDataFromServer",
  async () => {
    const response = await getInitialData();
    if (response.status === 200) {
      return response.data.data;
    }
  }
);

export const getProductListFromServer = createAsyncThunk(
  "main/getProductListFromServer",
  async (params?: {
    page?: number;
    limit?: number;
    categoryId?: string;
    inStockOnly?: boolean;
  }) => {
    const response = await getProductList(params);
    if (response.status === 200) {
      return response.data;
    }
  }
);

export const getProductDetailsFromServer = createAsyncThunk(
  "main/getProductDetailsFromServer",
  async (id: string) => {
    const response = await getProductDetails(id);
    if (response.status === 200) {
      return response.data.data;
    }
  }
);

export const applyOrderToServer = createAsyncThunk("main/applyOrderToServer", async (data: ApplyOrder) => {
    const response = await applyOrder(data)
    if(response.status === 201){
        toast.success(response.data.message, TOAST_OPTIONS);
    }
})

interface InitialState {
  bannerList: BannerItem[] | [];
  categoryList: CategoryItem[] | [];
  initialData: InitialData | null;
  productList: ProductDataCollection | null;
  productDetailsData: ProductDetails | null;
  productFilter: {
    categoryId?: string;
    inStockOnly?: boolean;
  } | null;
  singleCategory: {
    _id: string;
    name: string;
  } | null;
}

const initialState: InitialState = {
  bannerList: [],
  categoryList: [],
  initialData: null,
  productList: null,
  productDetailsData: null,
  productFilter: null,
  singleCategory: null,
};

const mainSlice = createSlice({
  name: "main",
  initialState,
  reducers: {
    handleProductFilter: (state, action) => {
      state.productFilter = action.payload;
    },
    resetFilters: (state) => {
      state.productFilter = {};
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(getBannerListFromServer.fulfilled, (state, action) => {
        state.bannerList = action.payload;
      })
      .addCase(getCategoryListFromServer.fulfilled, (state, action) => {
        state.categoryList = action.payload;
      })
      .addCase(getSingleCategoryFromServer.fulfilled, (state, action) => {
        state.singleCategory = action.payload;
      })
      .addCase(getInitialDataFromServer.fulfilled, (state, action) => {
        state.initialData = action.payload;
      })
      .addCase(getProductListFromServer.fulfilled, (state, action) => {
        state.productList = action.payload;
      })
      .addCase(getProductDetailsFromServer.fulfilled, (state, action) => {
        state.productDetailsData = action.payload;
      });
  },
});

export const { handleProductFilter, resetFilters } = mainSlice.actions;
export default mainSlice.reducer;
