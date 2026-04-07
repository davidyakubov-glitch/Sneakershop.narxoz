import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App'; // Проверь, что файл App.js лежит в папке src
import './styles/global.css'; // Проверь путь до CSS

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);