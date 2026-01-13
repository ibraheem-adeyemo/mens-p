import { combineReducers, configureStore } from "@reduxjs/toolkit";
// import { baseApi as api } from '../services/base-api';
import createWebStorage from "redux-persist/lib/storage/createWebStorage";
import { persistStore } from "redux-persist";
import { persistReducer } from "redux-persist";
import tableSlice from "./slices/table/tableSlice";
import crudSlice from "./slices/crud/crudSlice";
import authSlice from "./slices/auth.slice";

// Create a noop storage for SSR
const createNoopStorage = () => {
  return {
    getItem(_key: string) {
      return Promise.resolve(null);
    },
    setItem(_key: string, value: any) {
      return Promise.resolve(value);
    },
    removeItem(_key: string) {
      return Promise.resolve();
    },
  };
};

// Use client-side storage only when window is available
const storage =
  typeof window !== "undefined"
    ? createWebStorage("local")
    : createNoopStorage();

const rootReducer = combineReducers({
  table: tableSlice,
  crud: crudSlice,
  auth: authSlice,
  //   [api.reducerPath]: api.reducer,
});

const persistConfig = {
  key: "root",
  storage: storage,
  whitelist: ["auth"], // Persist auth state to maintain login across refreshes
};

const persistReducers = persistReducer(persistConfig, rootReducer);

// For Testing
export const testStore = () => {
  return configureStore({
    reducer: persistReducers,
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({
        serializableCheck: false,
      }).concat([]), //[api.middleware]
  });
};

const store = configureStore({
  reducer: persistReducers,
  devTools: process.env.NODE_ENV !== "production",
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }).concat([]), //[api.middleware]
});

const persistor = persistStore(store);

export type RootState = ReturnType<typeof rootReducer>;
export type AppStore = ReturnType<typeof testStore>;
export type AppDispatch = AppStore["dispatch"];

export { persistor, store };
