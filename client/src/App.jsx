import { Routes, Route, Navigate } from 'react-router-dom';

// Components
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/Layout';

// Pages
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Products from './pages/Products';
import ProductForm from './pages/ProductForm';
import Movements from './pages/Movements';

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

            {/* Public Routes */}

            <Route path="/login" element={<Login />} />

            <Route path="/register" element={<Register />} />

            {/* Protected Routes */}

            <Route element={<ProtectedRoute />}>
                <Route element={<Layout />}>

                    <Route index element={<Dashboard />} />

                    <Route
                        path="/products"
                        element={<Products />}
                    />

                    <Route
                        path="/products/new"
                        element={<ProductForm key="new" />}
                    />

                    <Route
                        path="/products/:id/edit"
                        element={<ProductForm key="edit" />}
                    />

                    <Route
                        path="/products/:id/movements"
                        element={<Movements />}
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