import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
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

    if (user) {
        return <Navigate to="/" replace />;
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            await login(form);
            navigate('/');
        } catch (err) {
            setError(getErrorMessage(err));
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="auth-page">
            <div className="auth-card">
                <div className="text-center mb-4">
                    <div className="brand-icon">
                        <i className="bi bi-box-seam"></i>
                    </div>

                    <h2 className="fw-bold mt-3">StockSmart</h2>

                    <p className="text-secondary">
                        Smart inventory. Smarter business.
                    </p>
                </div>

                <h4 className="fw-bold mb-3">Welcome back</h4>

                {error && (
                    <div className="alert alert-danger">{error}</div>
                )}

                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label className="form-label">Email address</label>

                        <input
                            type="email"
                            className="form-control"
                            placeholder="Enter your email"
                            value={form.email}
                            onChange={e => setForm({
                                ...form,
                                email: e.target.value
                            })}
                            required
                        />
                    </div>

                    <div className="mb-4">
                        <label className="form-label">Password</label>

                        <input
                            type="password"
                            className="form-control"
                            placeholder="Enter your password"
                            value={form.password}
                            onChange={e => setForm({
                                ...form,
                                password: e.target.value
                            })}
                            required
                        />
                    </div>

                    <button
                        className="btn btn-brand w-100"
                        disabled={loading}
                    >
                        {loading ? 'Signing in...' : 'Sign in'}
                    </button>
                </form>

                <p className="text-center mt-4 mb-0">
                    New to StockSmart?{' '}
                    <Link to="/register">Create an account</Link>
                </p>
            </div>
        </div>
    );
}