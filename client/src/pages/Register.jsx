import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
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

    if (user) {
        return <Navigate to="/" replace />;
    }

    function handleChange(e) {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setError('');

        if (form.password !== form.confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        setLoading(true);

        try {
            const { confirmPassword, ...details } = form;
            await register(details);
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
                        Start managing your business today
                    </p>
                </div>

                <h4 className="fw-bold mb-3">Create account</h4>

                {error && (
                    <div className="alert alert-danger">{error}</div>
                )}

                <form onSubmit={handleSubmit}>
                    {[
                        ['name', 'Full name', 'text'],
                        ['shopName', 'Shop name', 'text'],
                        ['email', 'Email address', 'email'],
                        ['password', 'Password', 'password'],
                        ['confirmPassword', 'Confirm password', 'password']
                    ].map(([name, label, type]) => (
                        <div className="mb-3" key={name}>
                            <label className="form-label">{label}</label>

                            <input
                                className="form-control"
                                name={name}
                                type={type}
                                value={form[name]}
                                onChange={handleChange}
                                minLength={type === 'password' ? 6 : undefined}
                                required
                            />
                        </div>
                    ))}

                    <button
                        className="btn btn-brand w-100"
                        disabled={loading}
                    >
                        {loading ? 'Creating account...' : 'Create account'}
                    </button>
                </form>

                <p className="text-center mt-4 mb-0">
                    Already registered? <Link to="/login">Sign in</Link>
                </p>
            </div>
        </div>
    );
}