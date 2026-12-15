import { useState } from 'react';
import {
    Link,
    Navigate,
    useNavigate
} from 'react-router-dom';

import { useAuth } from '../context/AuthContext';
import { getErrorMessage } from '../services/api';

export default function Login() {

    const { login, user } = useAuth();
    const navigate = useNavigate();

    const [form, setForm] = useState({
        email: '',
        password: ''
    });

    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    if (user) {
        return <Navigate to="/dashboard" replace />;
    }

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError('');
        setLoading(true);

        try {
            await login(form);
            navigate('/dashboard', { replace: true });

        } catch (error) {
            setError(getErrorMessage(error));

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">

            <div className="auth-card">

                <Link
                    to="/"
                    className="text-decoration-none text-secondary small"
                >
                    <i className="bi bi-arrow-left me-2"></i>
                    Back to Home
                </Link>

                <div className="text-center mt-4 mb-4">

                    <div className="brand-icon mx-auto mb-3">
                        <i className="bi bi-box-seam"></i>
                    </div>

                    <h2 className="fw-bold mb-2">
                        Stock<span style={{ color: '#0d9488' }}>
                            Smart
                        </span>
                    </h2>

                    <h5 className="fw-semibold">
                        Welcome Back
                    </h5>

                    <p className="text-secondary small">
                        Sign in to manage your inventory and sales.
                    </p>

                </div>

                {error && (
                    <div className="alert alert-danger" role="alert">
                        <i className="bi bi-exclamation-circle me-2"></i>
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit}>

                    <div className="mb-3">

                        <label
                            htmlFor="email"
                            className="form-label"
                        >
                            Email Address
                        </label>

                        <div className="input-group">

                            <span className="input-group-text bg-light">
                                <i className="bi bi-envelope"></i>
                            </span>

                            <input
                                id="email"
                                type="email"
                                name="email"
                                className="form-control"
                                placeholder="Enter your email"
                                value={form.email}
                                onChange={handleChange}
                                autoComplete="email"
                                required
                            />

                        </div>

                    </div>

                    <div className="mb-4">

                        <label
                            htmlFor="password"
                            className="form-label"
                        >
                            Password
                        </label>

                        <div className="input-group">

                            <span className="input-group-text bg-light">
                                <i className="bi bi-lock"></i>
                            </span>

                            <input
                                id="password"
                                type={showPassword ? 'text' : 'password'}
                                name="password"
                                className="form-control"
                                placeholder="Enter your password"
                                value={form.password}
                                onChange={handleChange}
                                autoComplete="current-password"
                                required
                            />

                            <button
                                type="button"
                                className="btn btn-outline-secondary"
                                onClick={() => setShowPassword(!showPassword)}
                                aria-label={
                                    showPassword
                                        ? 'Hide password'
                                        : 'Show password'
                                }
                            >
                                <i
                                    className={
                                        showPassword
                                            ? 'bi bi-eye-slash'
                                            : 'bi bi-eye'
                                    }
                                ></i>
                            </button>

                        </div>

                    </div>

                    <button
                        type="submit"
                        className="btn btn-brand w-100"
                        disabled={loading}
                    >
                        {loading ? (
                            <>
                                <span
                                    className="spinner-border spinner-border-sm me-2"
                                    aria-hidden="true"
                                ></span>
                                Signing In...
                            </>
                        ) : (
                            <>
                                Sign In
                                <i className="bi bi-arrow-right ms-2"></i>
                            </>
                        )}
                    </button>

                </form>

                <div className="text-center mt-4">

                    <p className="text-secondary small mb-0">
                        Don't have an account?{' '}

                        <Link
                            to="/register"
                            className="fw-semibold text-decoration-none"
                        >
                            Create Account
                        </Link>
                    </p>

                </div>

                <hr className="my-4" />

                <div className="text-center text-secondary small">

                    <i className="bi bi-shield-check me-2"></i>

                    Secure inventory management

                </div>

            </div>

        </div>
    );
}