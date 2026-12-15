import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {

    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/', { replace: true });
    };

    return (
        <nav className="navbar navbar-expand-lg navbar-dark app-navbar">

            <div className="container-fluid px-3 px-lg-4">

                {/* Brand */}

                <Link
                    className="navbar-brand fw-bold fs-4"
                    to="/dashboard"
                >
                    <i className="bi bi-box-seam me-2"></i>
                    Stock<span style={{ color: '#5eead4' }}>Smart</span>
                </Link>

                {/* Mobile Navigation Toggle */}

                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#mainNavbar"
                    aria-controls="mainNavbar"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div
                    className="collapse navbar-collapse"
                    id="mainNavbar"
                >

                    {/* Main Navigation */}

                    <ul className="navbar-nav me-auto mb-2 mb-lg-0">

                        <li className="nav-item">
                            <NavLink
                                to="/dashboard"
                                className="nav-link"
                                end
                            >
                                <i className="bi bi-grid me-2"></i>
                                Dashboard
                            </NavLink>
                        </li>

                        <li className="nav-item">
                            <NavLink
                                to="/products"
                                className="nav-link"
                            >
                                <i className="bi bi-box-seam me-2"></i>
                                Products
                            </NavLink>
                        </li>

                        <li className="nav-item">
                            <NavLink
                                to="/sales"
                                className="nav-link"
                            >
                                <i className="bi bi-bar-chart-line me-2"></i>
                                Sales Report
                            </NavLink>
                        </li>

                        <li className="nav-item">
                            <NavLink
                                to="/"
                                className="nav-link"
                                end
                            >
                                <i className="bi bi-house me-2"></i>
                                Home
                            </NavLink>
                        </li>

                    </ul>

                    {/* User Information */}

                    <div className="d-flex flex-wrap align-items-center gap-3 py-2 py-lg-0">

                        <div className="d-flex align-items-center gap-2">

                            <div
                                className="d-flex align-items-center justify-content-center rounded-circle"
                                style={{
                                    width: '42px',
                                    height: '42px',
                                    background: 'rgba(45,212,191,.15)',
                                    color: '#5eead4'
                                }}
                            >
                                <i className="bi bi-person-fill fs-5"></i>
                            </div>

                            <div>

                                <div className="text-white fw-semibold small">
                                    {user?.shopName || 'My Shop'}
                                </div>

                                <div
                                    className="small"
                                    style={{ color: '#94a3b8' }}
                                >
                                    {user?.name || 'Shop Owner'}
                                </div>

                            </div>

                        </div>

                        {/* Logout Button */}

                        <button
                            type="button"
                            className="btn btn-outline-light btn-sm px-3"
                            onClick={handleLogout}
                        >
                            <i className="bi bi-box-arrow-right me-2"></i>
                            Logout
                        </button>

                    </div>

                </div>

            </div>

        </nav>
    );
}