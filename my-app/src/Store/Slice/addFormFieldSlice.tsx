import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface ConfigState {
  FieldData: any;
  FormTitle: any;
  SettingsData: any;
  TaxonmiesOption: any;
  PostTypeOption: any;
  TaxonmyOption: any;
}

const initialState: ConfigState = {
  FieldData: [],
  FormTitle: JSON.parse(localStorage.getItem('FormTitle') || '""'),
  SettingsData: [],
  TaxonmiesOption: [],
  PostTypeOption: [],
  TaxonmyOption: []
};

const addFormFieldSlice = createSlice({
  name: 'formFields',
  initialState,
  reducers: {
    setFieldData: (state, action: PayloadAction<any>) => {
      state.FieldData = action.payload;
    },
    setFormTitle: (state, action: PayloadAction<any>) => {
      state.FormTitle = action.payload;
      localStorage.setItem('FormTitle', JSON.stringify(action.payload)); // ✅ persist only this
    },
    setSettingsData: (state, action: PayloadAction<any>) => {
      state.SettingsData = action.payload;
    },
    setTaxonmiesOption: (state, action: PayloadAction<any>) => {
      state.TaxonmiesOption = action.payload;
    },
    setPostTypeOption: (state, action: PayloadAction<any>) => {
      state.PostTypeOption = action.payload;
    },
    setTaxonmyOption: (state, action: PayloadAction<any>) => {
      state.TaxonmyOption = action.payload;
    }
  },
});

export const {
  setFieldData,
  setFormTitle,
  setSettingsData,
  setTaxonmiesOption,
  setPostTypeOption,
  setTaxonmyOption
} = addFormFieldSlice.actions;

export default addFormFieldSlice.reducer;
