import { configureStore } from '@reduxjs/toolkit';
import tabReducer from './Slice/layoutSlice';
import taxonomieSlice from './Slice/taxonomieSlice'
import addFormFieldSlice from './Slice/addFormFieldSlice'
import postTypeSlice from './Slice/postDataSlice'

const store = configureStore({
  reducer: {
    tabs: tabReducer,
    form: taxonomieSlice,
    config: addFormFieldSlice,
    bucket: postTypeSlice
  },
});

export default store;
