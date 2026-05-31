import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Layout from './components/Layout';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import JobForm from './pages/JobForm';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Main Layout containing Header Navbar */}
          <Route path="/" element={<Layout />}>
            {/* Dashboard Listing View */}
            <Route index element={<Dashboard />} />
            
            {/* CRUD Management Views */}
            <Route path="add-job" element={<JobForm />} />
            <Route path="edit-job/:id" element={<JobForm />} />
            
            {/* Auth Views */}
            <Route path="login" element={<Login />} />
            <Route path="register" element={<Register />} />
            
            {/* Wildcard Catchall -> Redirects to main page */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
