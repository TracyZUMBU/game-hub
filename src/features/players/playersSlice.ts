import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface Player {
  id: string;
  name: string;
  team?: string;
  points: number;
}

interface PlayersState {
  list: Player[];
}

const initialState: PlayersState = {
  list: [],
};

const playersSlice = createSlice({
  name: "players",
  initialState,
  reducers: {
    addPlayer(state, action: PayloadAction<{ name: string; team?: string }>) {
      const id = crypto.randomUUID();
      state.list.push({
        id,
        name: action.payload.name,
        team: action.payload.team,
        points: 0,
      });
    },
    resetPlayers(state) {
      state.list = [];
    },
    addPoints(
      state,
      action: PayloadAction<{ playerId: string; points: number }>
    ) {
      const player = state.list.find((p) => p.id === action.payload.playerId);
      if (player) player.points += action.payload.points;
    },
  },
});

export const { addPlayer, resetPlayers, addPoints } = playersSlice.actions;
export default playersSlice.reducer;
