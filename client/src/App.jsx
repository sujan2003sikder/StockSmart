import { Routes, Route, Navigate } from 'react-router-dom';

import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/Layout';

import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';

function ComingSoon() {
    return (
        <div className="content-card text-center py-5">
            <i className="bi bi-tools fs-1"></i>
            <h3 className="mt-3">Under Development</h3>
            <p>This module will be available shortly.</p>
        </div>
    );
}

export default function App() {
    return (
        <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            <Route element={<ProtectedRoute />}>
                <Route element={<Layout />}>

                    <Route index element={<Dashboard />} />

                    <Route
                        path="/products"
                        element={<ComingSoon />}
                    />

                    <Route
                        path="/products/new"
                        element={<ComingSoon />}
                    />

                    <Route
                        path="/products/:id/edit"
                        element={<ComingSoon />}
                    />

                    <Route
                        path="/products/:id/movements"
                        element={<ComingSoon />}
                    />

                    <Route
                        path="/sales"
                        element={<ComingSoon />}
                    />

                </Route>
            </Route>

            <Route
                path="*"
                element={<Navigate to="/" replace />}
            />
        </Routes>
    );
}