import { createSlice, PayloadAction } from '@reduxjs/toolkit';


interface TabState {
    activeTab: number;
}

const initialState: TabState = {
    activeTab: 0,
};

const tabSlice = createSlice({
    name: 'tabs',
    initialState,
    reducers: {
        setTab: (state, action: PayloadAction<number>) => {
            state.activeTab = action.payload;
        },
    },
});

export const { setTab } = tabSlice.actions;

export default tabSlice.reducer;
