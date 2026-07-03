import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { Meeting } from "@/types";

interface MeetingsState {
  items: Meeting[];
  selectedId: string | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: MeetingsState = {
  items: [],
  selectedId: null,
  isLoading: false,
  error: null,
};

export const meetingsSlice = createSlice({
  name: "meetings",
  initialState,
  reducers: {
    setMeetings(state, action: PayloadAction<Meeting[]>) {
      state.items = action.payload;
    },
    selectMeeting(state, action: PayloadAction<string | null>) {
      state.selectedId = action.payload;
    },
    setLoading(state, action: PayloadAction<boolean>) {
      state.isLoading = action.payload;
    },
    setError(state, action: PayloadAction<string | null>) {
      state.error = action.payload;
    },
    upsertMeeting(state, action: PayloadAction<Meeting>) {
      const idx = state.items.findIndex((m) => m.id === action.payload.id);
      if (idx >= 0) {
        state.items[idx] = action.payload;
      } else {
        state.items.unshift(action.payload);
      }
    },
    removeMeeting(state, action: PayloadAction<string>) {
      state.items = state.items.filter((m) => m.id !== action.payload);
    },
  },
});

export const {
  setMeetings,
  selectMeeting,
  setLoading,
  setError,
  upsertMeeting,
  removeMeeting,
} = meetingsSlice.actions;

export default meetingsSlice.reducer;
