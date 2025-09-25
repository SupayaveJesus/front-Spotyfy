import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { MyProvider } from './context/Context';
import Layout from './components/Layout';
import Home from './pages/Home';
import './index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MyProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            {/* Otras rutas pueden ir aquí */}
          </Route>
        </Routes>
      </BrowserRouter>
    </MyProvider>
  </StrictMode>
);  