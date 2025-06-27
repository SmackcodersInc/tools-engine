import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface ConfigState {
  FieldData: any;
}

const initialState: ConfigState = {
  FieldData: JSON.parse(localStorage.getItem('FieldData') || '[]'), // 👈 hydrate
};

const addFormFieldSlice = createSlice({
  name: 'formFields',
  initialState,
  reducers: {
    setFieldData: (state, action: PayloadAction<any>) => {
      state.FieldData = action.payload;
      localStorage.setItem('FieldData', JSON.stringify(action.payload)); // 👈 persist
    },
  },
});

export const { setFieldData } = addFormFieldSlice.actions;
export default addFormFieldSlice.reducer;
