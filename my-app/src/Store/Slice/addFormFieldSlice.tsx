import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface ConfigState {
    FieldData: any

}

const initialState: ConfigState = {
    FieldData: []
};

const addFormFieldSlice = createSlice({
    name: 'config',
    initialState,
    reducers: {
        setFieldData: (
            state,
            action: PayloadAction<any>
        ) => {
            state.FieldData = action.payload;
        },


    },
});

export const { setFieldData } = addFormFieldSlice.actions;

export default addFormFieldSlice.reducer;
