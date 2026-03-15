import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import Navbar from './components/Navbar.jsx';
import App from './App.js';
import ProjectPage from './components/props/ProjectPage.jsx'
import { BrowserRouter, Route, Routes } from 'react-router-dom';


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <Navbar />
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        {/* <Route path="/test" element={<Testpage />} /> */}
        <Route path="/projectpage/:id" element={<ProjectPage/>} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);

