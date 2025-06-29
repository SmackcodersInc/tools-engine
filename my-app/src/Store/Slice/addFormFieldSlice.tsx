import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface ConfigState {
  FieldData: any;
  FormTitle: any;
  SettingsData: any;
}

const initialState: ConfigState = {
  FieldData: JSON.parse(localStorage.getItem('FieldData') || '[]'),
  FormTitle: JSON.parse(localStorage.getItem('FormTitle') || '""'),
  SettingsData: JSON.parse(localStorage.getItem('SettingsData') || '[]'),
};

const addFormFieldSlice = createSlice({
  name: 'formFields',
  initialState,
  reducers: {
    setFieldData: (state, action: PayloadAction<any>) => {
      state.FieldData = action.payload;
      localStorage.setItem('FieldData', JSON.stringify(action.payload)); // 👈 persist
    },
    setFormTitle: (state, action: PayloadAction<any>) => {
      state.FormTitle = action.payload;                    // ✅ store in the right key
      localStorage.setItem('FormTitle', JSON.stringify(action.payload)); // ✅ persist
    },

    setSettingsData: (state, action: PayloadAction<any>) => {
      state.FieldData = action.payload;
      localStorage.setItem('SettingsData', JSON.stringify(action.payload)); // 👈 persist
    },
  },
});

export const { setFieldData, setFormTitle, setSettingsData } = addFormFieldSlice.actions;
export default addFormFieldSlice.reducer;
