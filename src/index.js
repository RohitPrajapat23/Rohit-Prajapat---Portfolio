import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import Props from './Props';
import Counter from './Counter';
import Useeffect from './Useeffect';
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
    <Props name = "Rohit Prajapat" age ={21}/>
    <Counter/>
    <Useeffect/>
    
  </React.StrictMode>
);


reportWebVitals();
