import React from 'react';
import Layout from './Layout';
import './App.css';
import store from './Store/store';
import { Provider } from 'react-redux';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const App: React.FC = () => {
  return (
    <Provider store={store}>
      <Layout />
      <ToastContainer position="top-right" style={{ top: '60px' }} />
    </Provider>
  );
};

export default App;