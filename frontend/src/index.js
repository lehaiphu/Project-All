import React from 'react';
import{render} from 'react-dom'
import{createStore}from 'redux'
import{Provider}from'react-redux'
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
// import reducer from './components/store/reducer';
import reducer from './components/store/reducer';
import { AuthProvider } from './admin/AuthContext';

const store = createStore(reducer,window._REDUX_DEVTOOLS_EXTENSION_ && window._REDUX_DEVTOOLS_EXTENSION_())
render((
  <AuthProvider>
  <BrowserRouter>
    <Provider store={store}>
    <App />
    </Provider>
  </BrowserRouter>
  </AuthProvider>
),document.getElementById('root'));