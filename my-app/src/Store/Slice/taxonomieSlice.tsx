import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface ConfigState {
    taxonomieData: any[];
}

const initialState: ConfigState = {
    taxonomieData: JSON.parse(localStorage.getItem('taxonomieData') || '[]'),
};

const taxonomieSlice = createSlice({
    name: 'taxonomieData',
    initialState,
    reducers: {
        setTaxonomieData: (state, action: PayloadAction<any[]>) => {
            state.taxonomieData = action.payload;
            localStorage.setItem('taxonomieData', JSON.stringify(action.payload));
        },
    },
});

export const { setTaxonomieData } = taxonomieSlice.actions;
export default taxonomieSlice.reducer;
