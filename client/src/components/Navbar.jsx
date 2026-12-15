import { NavLink, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    function handleLogout() {
        logout();
        navigate('/login');
    }

    return (
        <nav className="navbar navbar-expand-lg navbar-dark app-navbar">
            <div className="container-fluid px-3 px-lg-4">

                <Link className="navbar-brand fw-bold" to="/">
                    <i className="bi bi-box-seam me-2"></i>
                    StockSmart
                </Link>

                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#mainNavbar"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="mainNavbar">
                    <div className="navbar-nav me-auto ms-lg-4">

                        <NavLink className="nav-link" to="/" end>
                            <i className="bi bi-grid me-2"></i>
                            Dashboard
                        </NavLink>

                        <NavLink className="nav-link" to="/products">
                            <i className="bi bi-boxes me-2"></i>
                            Products
                        </NavLink>

                        <NavLink className="nav-link" to="/sales">
                            <i className="bi bi-bar-chart me-2"></i>
                            Sales Report
                        </NavLink>

                    </div>

                    <div className="d-flex flex-wrap align-items-center gap-3 py-2">
                        <div className="text-white">
                            <div className="small fw-semibold">
                                {user?.shopName}
                            </div>

                            <div className="small text-white-50">
                                {user?.name}
                            </div>
                        </div>

                        <button
                            className="btn btn-outline-light btn-sm"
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