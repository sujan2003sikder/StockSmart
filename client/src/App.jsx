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
import Sales from './pages/Sales';

export default function App() {
    return (
        <Routes>

            {/* Public Routes */}

            <Route
                path="/login"
                element={<Login />}
            />

            <Route
                path="/register"
                element={<Register />}
            />

            {/* Protected Routes */}

            <Route element={<ProtectedRoute />}>
                <Route element={<Layout />}>

                    {/* Dashboard */}

                    <Route
                        index
                        element={<Dashboard />}
                    />

                    {/* Product Management */}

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

                    {/* Stock Movements */}

                    <Route
                        path="/products/:id/movements"
                        element={<Movements />}
                    />

                    {/* Sales Report */}

                    <Route
                        path="/sales"
                        element={<Sales />}
                    />

                </Route>
            </Route>

            {/* Fallback Route */}

            <Route
                path="*"
                element={<Navigate to="/" replace />}
            />

        </Routes>
    );
}