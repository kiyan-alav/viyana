import { configureStore, ThunkAction, Action } from "@reduxjs/toolkit";
import authReducer from "@/redux/slice/AuthSlice";
import mainReducer from "@/redux/slice/MianSlice";
import adminReducer from "@/redux/slice/AdminSlice";

const store = configureStore({
  reducer: {
    auth: authReducer,
    main: mainReducer,
    admin: adminReducer,
  },
});

export default store;
export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;
export type AppThunk<ReturnType = void> = ThunkAction<
  ReturnType,
  RootState,
  unknown,
  Action<string>
>;
