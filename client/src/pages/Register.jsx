import { useState } from 'react';
import {
    Link,
    Navigate,
    useNavigate
} from 'react-router-dom';

import { useAuth } from '../context/AuthContext';
import { getErrorMessage } from '../services/api';

export default function Register() {

    const { register, user } = useAuth();
    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: '',
        shopName: '',
        email: '',
        password: '',
        confirmPassword: ''
    });

    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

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

        if (form.password.length < 6) {
            setError('Password must contain at least 6 characters.');
            return;
        }

        if (form.password !== form.confirmPassword) {
            setError('Passwords do not match.');
            return;
        }

        setLoading(true);

        try {

            const {
                confirmPassword,
                ...registrationData
            } = form;

            await register(registrationData);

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
                        Create Your Account
                    </h5>

                    <p className="text-secondary small">
                        Start managing your business smarter.
                    </p>

                </div>

                {error && (
                    <div className="alert alert-danger" role="alert">
                        <i className="bi bi-exclamation-circle me-2"></i>
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit}>

                    {/* Full Name */}

                    <div className="mb-3">

                        <label
                            htmlFor="name"
                            className="form-label"
                        >
                            Full Name
                        </label>

                        <div className="input-group">

                            <span className="input-group-text bg-light">
                                <i className="bi bi-person"></i>
                            </span>

                            <input
                                id="name"
                                type="text"
                                name="name"
                                className="form-control"
                                placeholder="Enter your full name"
                                value={form.name}
                                onChange={handleChange}
                                autoComplete="name"
                                required
                            />

                        </div>

                    </div>

                    {/* Shop Name */}

                    <div className="mb-3">

                        <label
                            htmlFor="shopName"
                            className="form-label"
                        >
                            Shop Name
                        </label>

                        <div className="input-group">

                            <span className="input-group-text bg-light">
                                <i className="bi bi-shop"></i>
                            </span>

                            <input
                                id="shopName"
                                type="text"
                                name="shopName"
                                className="form-control"
                                placeholder="Enter your shop name"
                                value={form.shopName}
                                onChange={handleChange}
                                autoComplete="organization"
                                required
                            />

                        </div>

                    </div>

                    {/* Email */}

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

                    {/* Password */}

                    <div className="mb-3">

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
                                placeholder="Create a password"
                                value={form.password}
                                onChange={handleChange}
                                autoComplete="new-password"
                                minLength={6}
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

                        <small className="text-secondary">
                            Minimum 6 characters.
                        </small>

                    </div>

                    {/* Confirm Password */}

                    <div className="mb-4">

                        <label
                            htmlFor="confirmPassword"
                            className="form-label"
                        >
                            Confirm Password
                        </label>

                        <div className="input-group">

                            <span className="input-group-text bg-light">
                                <i className="bi bi-shield-lock"></i>
                            </span>

                            <input
                                id="confirmPassword"
                                type={
                                    showConfirmPassword
                                        ? 'text'
                                        : 'password'
                                }
                                name="confirmPassword"
                                className="form-control"
                                placeholder="Confirm your password"
                                value={form.confirmPassword}
                                onChange={handleChange}
                                autoComplete="new-password"
                                minLength={6}
                                required
                            />

                            <button
                                type="button"
                                className="btn btn-outline-secondary"
                                onClick={() =>
                                    setShowConfirmPassword(!showConfirmPassword)
                                }
                                aria-label={
                                    showConfirmPassword
                                        ? 'Hide confirmed password'
                                        : 'Show confirmed password'
                                }
                            >
                                <i
                                    className={
                                        showConfirmPassword
                                            ? 'bi bi-eye-slash'
                                            : 'bi bi-eye'
                                    }
                                ></i>
                            </button>

                        </div>

                    </div>

                    {/* Submit Button */}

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
                                Creating Account...
                            </>
                        ) : (
                            <>
                                Create Account
                                <i className="bi bi-arrow-right ms-2"></i>
                            </>
                        )}
                    </button>

                </form>

                <div className="text-center mt-4">

                    <p className="text-secondary small mb-0">
                        Already have an account?{' '}

                        <Link
                            to="/login"
                            className="fw-semibold text-decoration-none"
                        >
                            Sign In
                        </Link>

                    </p>

                </div>

                <hr className="my-4" />

                <div className="text-center text-secondary small">

                    <i className="bi bi-shield-check me-2"></i>

                    Your business data stays protected.

                </div>

            </div>

        </div>
    );
}