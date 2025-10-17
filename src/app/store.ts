import { configureStore } from "@reduxjs/toolkit";
import {
  useDispatch,
  useSelector,
  type TypedUseSelectorHook,
} from "react-redux";
import { loadState, persistMiddleware } from "./persistMiddleware";

import adminReducer from "../features/admin/adminSlice";
import gamesReducer from "../features/games/gamesSlice";
import playersReducer from "../features/players/playersSlice";
import sessionReducer from "../features/session/sessionSlice";

const preloadedState = loadState();

export const store = configureStore({
  reducer: {
    admin: adminReducer,
    players: playersReducer,
    session: sessionReducer,
    games: gamesReducer,
  },
  preloadedState: preloadedState as unknown, // ✅ on force le typage léger ici
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }).concat(persistMiddleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

// Hooks Redux typés
export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
