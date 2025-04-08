import authReducer from "@/redux/slice/AuthSlice";
import mainReducer from "@/redux/slice/MainSlice";
import adminReducer from "@/redux/slice/AdminSlice";
import myAccountReducer from "@/redux/slice/MyAccountSlice";
import { configureStore, ThunkAction, Action } from "@reduxjs/toolkit";

const store = configureStore({
  reducer: {
    auth: authReducer,
    main: mainReducer,
    admin: adminReducer,
    myAccount: myAccountReducer,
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
