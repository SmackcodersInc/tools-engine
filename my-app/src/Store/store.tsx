import { configureStore } from '@reduxjs/toolkit';
import tabReducer from './Slice/layoutSlice';
import formReducer from './Slice/formSlice'
import addFormFieldSlice from './Slice/addFormFieldSlice'
import databucketReducer from './Slice/databucketSlice'

const store = configureStore({
  reducer: {
    tabs: tabReducer,
    form: formReducer,
    config: addFormFieldSlice,
    bucket: databucketReducer
  },
});

export default store;
