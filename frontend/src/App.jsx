import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
// No App.css import needed - using Tailwind
import Dashboard from './pages/Dashboard'
import Builder from './pages/Builder'
import Login from './pages/Login'
import Register from './pages/Register'
import { useAuth } from './context/AuthContext'

import { Toaster } from 'react-hot-toast'

const ProtectedRoute = ({ children }) => {
    const { user, loading } = useAuth();
    if (loading) return <div className="h-screen flex items-center justify-center font-bold text-blue-600 font-sans uppercase tracking-[0.2em] animate-pulse">Loading...</div>;
    if (!user) return <Navigate to="/login" />;
    return children;
};

function App() {
    return (
        <Router>
            <div className="min-h-screen">
                <Toaster position="top-center" toastOptions={{ className: 'font-sans font-bold text-sm shadow-xl' }} />
                <Routes>
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
                    <Route path="/builder" element={<ProtectedRoute><Builder /></ProtectedRoute>} />
                    <Route path="/builder/:id" element={<ProtectedRoute><Builder /></ProtectedRoute>} />
                    <Route path="/" element={<Navigate to="/dashboard" />} />
                </Routes>
            </div>
        </Router>
    )
}

export default App
