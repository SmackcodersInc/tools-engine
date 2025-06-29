import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface ConfigState {
    PostData: any[];
}

const initialState: ConfigState = {
    PostData: JSON.parse(localStorage.getItem('PostData') || '[]'),
};

const postTypeSlice = createSlice({
    name: 'PostData',
    initialState,
    reducers: {
        setPostData: (state, action: PayloadAction<any[]>) => {
            state.PostData = action.payload;
            localStorage.setItem('PostData', JSON.stringify(action.payload));
        },
    },
});

export const { setPostData } = postTypeSlice.actions;
export default postTypeSlice.reducer;
