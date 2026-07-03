import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { InboxData } from "@/types";

interface InboxState {
  data: InboxData | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: InboxState = {
  data: null,
  isLoading: false,
  error: null,
};

export const inboxSlice = createSlice({
  name: "inbox",
  initialState,
  reducers: {
    setInboxData(state, action: PayloadAction<InboxData>) {
      state.data = action.payload;
    },
    setLoading(state, action: PayloadAction<boolean>) {
      state.isLoading = action.payload;
    },
    setError(state, action: PayloadAction<string | null>) {
      state.error = action.payload;
    },
    clearInbox(state) {
      state.data = null;
      state.error = null;
    },
  },
});

export const { setInboxData, setLoading, setError, clearInbox } = inboxSlice.actions;
export default inboxSlice.reducer;
