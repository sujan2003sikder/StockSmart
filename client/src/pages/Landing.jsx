import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Landing.css';

const features = [
    {
        icon: 'bi-box-seam',
        title: 'Smart Inventory',
        description: 'Organize products, generate validated SKUs and monitor inventory in real time.'
    },
    {
        icon: 'bi-graph-up-arrow',
        title: 'Sales & Profit Tracking',
        description: 'Track sales, taxable revenue, inventory costs and business profitability.'
    },
    {
        icon: 'bi-calculator',
        title: 'Automated GST',
        description: 'Calculate category-specific GST and taxable amounts automatically.'
    },
    {
        icon: 'bi-shield-check',
        title: 'Secure by Design',
        description: 'JWT authentication and owner-specific data isolation protect your business data.'
    },
    {
        icon: 'bi-arrow-left-right',
        title: 'Reliable Stock Control',
        description: 'Record stock movements with weighted average costing and overselling protection.'
    },
    {
        icon: 'bi-phone',
        title: 'Manage Anywhere',
        description: 'Access your inventory through a responsive interface on desktop, tablet or mobile.'
    }
];

export default function Landing() {
    const { user } = useAuth();

    return (
        <div className="landing-page">

            {/* Navigation */}
            <nav className="navbar navbar-expand-lg navbar-dark landing-nav">
                <div className="container">

                    <Link className="navbar-brand fw-bold fs-3" to="/">
                        <i className="bi bi-box-seam me-2"></i>
                        Stock<span>Smart</span>
                    </Link>

                    <button
                        className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#landingNav"
                        aria-label="Toggle navigation"
                    >
                        <span className="navbar-toggler-icon"></span>
                    </button>

                    <div className="collapse navbar-collapse" id="landingNav">
                        <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-3">

                            <li className="nav-item">
                                <a className="nav-link" href="#features">
                                    Features
                                </a>
                            </li>

                            <li className="nav-item">
                                <a className="nav-link" href="#how-it-works">
                                    How It Works
                                </a>
                            </li>

                            {user ? (
                                <li className="nav-item">
                                    <Link className="landing-btn" to="/dashboard">
                                        Dashboard
                                    </Link>
                                </li>
                            ) : (
                                <>
                                    <li className="nav-item">
                                        <Link className="nav-link" to="/login">
                                            Sign In
                                        </Link>
                                    </li>

                                    <li className="nav-item">
                                        <Link className="landing-btn" to="/register">
                                            Get Started
                                        </Link>
                                    </li>
                                </>
                            )}

                        </ul>
                    </div>
                </div>
            </nav>

            {/* Hero */}
            <section className="landing-hero">
                <div className="container">
                    <div className="row align-items-center g-5">

                        <div className="col-lg-6">

                            <div className="hero-label">
                                <i className="bi bi-lightning-charge-fill me-2"></i>
                                SMART INVENTORY MANAGEMENT
                            </div>

                            <h1>
                                Manage smarter.<br />
                                Sell better.<br />
                                <span>Grow faster.</span>
                            </h1>

                            <p className="hero-description">
                                Take control of your inventory, simplify
                                stock management, automate GST calculations
                                and make better business decisions with
                                StockSmart.
                            </p>

                            <div className="d-flex flex-wrap gap-3">
                                <Link
                                    className="landing-btn landing-btn-lg"
                                    to={user ? '/dashboard' : '/register'}
                                >
                                    {user ? 'Open Dashboard' : 'Get Started Free'}
                                    <i className="bi bi-arrow-right ms-2"></i>
                                </Link>

                                <a
                                    className="landing-outline-btn"
                                    href="#features"
                                >
                                    Explore Features
                                </a>
                            </div>

                            <div className="hero-trust">
                                <span>
                                    <i className="bi bi-check-circle-fill"></i>
                                    Secure Access
                                </span>
                                <span>
                                    <i className="bi bi-check-circle-fill"></i>
                                    GST Ready
                                </span>
                                <span>
                                    <i className="bi bi-check-circle-fill"></i>
                                    Mobile Friendly
                                </span>
                            </div>

                        </div>

                        {/* Dashboard Preview */}
                        <div className="col-lg-6">

                            <div className="dashboard-preview">

                                <div className="preview-header">
                                    <div>
                                        <small>STOCKSMART</small>
                                        <h5>Business Overview</h5>
                                    </div>

                                    <span className="preview-tag">
                                        Sample Data
                                    </span>
                                </div>

                                <div className="row g-3 mb-4">

                                    <div className="col-6">
                                        <div className="preview-stat">
                                            <i className="bi bi-box-seam"></i>
                                            <small>Total Products</small>
                                            <h3>128</h3>
                                        </div>
                                    </div>

                                    <div className="col-6">
                                        <div className="preview-stat">
                                            <i className="bi bi-currency-rupee"></i>
                                            <small>Inventory Value</small>
                                            <h3>₹84,500</h3>
                                        </div>
                                    </div>

                                    <div className="col-6">
                                        <div className="preview-stat">
                                            <i className="bi bi-graph-up-arrow"></i>
                                            <small>Total Profit</small>
                                            <h3>₹12,450</h3>
                                        </div>
                                    </div>

                                    <div className="col-6">
                                        <div className="preview-stat">
                                            <i className="bi bi-exclamation-triangle"></i>
                                            <small>Low Stock</small>
                                            <h3>04</h3>
                                        </div>
                                    </div>

                                </div>

                                <div className="preview-chart">
                                    <h6>Weekly Sales Overview</h6>

                                    <div className="chart-bars">
                                        {[35, 62, 48, 80, 58, 90, 74].map(
                                            (height, index) => (
                                                <div className="chart-column" key={index}>
                                                    <div
                                                        className="chart-bar"
                                                        style={{ height: `${height}%` }}
                                                    ></div>
                                                    <small>
                                                        {['M', 'T', 'W', 'T', 'F', 'S', 'S'][index]}
                                                    </small>
                                                </div>
                                            )
                                        )}
                                    </div>
                                </div>

                            </div>

                        </div>
                    </div>
                </div>
            </section>

            {/* Technology Highlights */}
            <section className="landing-highlights">
                <div className="container">
                    <div className="row g-4 text-center">

                        <div className="col-6 col-lg-3">
                            <h3>4</h3>
                            <p>Product Categories</p>
                        </div>

                        <div className="col-6 col-lg-3">
                            <h3>3</h3>
                            <p>Stock Movement Types</p>
                        </div>

                        <div className="col-6 col-lg-3">
                            <h3>6</h3>
                            <p>Dashboard Metrics</p>
                        </div>

                        <div className="col-6 col-lg-3">
                            <h3>IST</h3>
                            <p>Localized Reporting</p>
                        </div>

                    </div>
                </div>
            </section>

            {/* Features */}
            <section id="features" className="landing-section">
                <div className="container">

                    <div className="section-heading">
                        <span>POWERFUL FEATURES</span>
                        <h2>Everything your business needs</h2>
                        <p>
                            Simplify everyday operations with intelligent
                            inventory management tools.
                        </p>
                    </div>

                    <div className="row g-4">

                        {features.map(feature => (
                            <div className="col-md-6 col-lg-4" key={feature.title}>
                                <div className="landing-feature-card">

                                    <div className="feature-icon">
                                        <i className={`bi ${feature.icon}`}></i>
                                    </div>

                                    <h4>{feature.title}</h4>
                                    <p>{feature.description}</p>

                                </div>
                            </div>
                        ))}

                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section id="how-it-works" className="landing-section steps-section">
                <div className="container">

                    <div className="section-heading">
                        <span>SIMPLE WORKFLOW</span>
                        <h2>Get started in three easy steps</h2>
                    </div>

                    <div className="row g-4 text-center">

                        {[
                            ['01', 'Create Your Account',
                                'Register your shop and access your secure workspace.'],
                            ['02', 'Add Your Products',
                                'Organize your catalogue, set prices and record incoming stock.'],
                            ['03', 'Track & Grow',
                                'Record sales, monitor profits and manage your inventory.']
                        ].map(([number, title, description]) => (
                            <div className="col-md-4" key={number}>
                                <div className="landing-step">
                                    <div className="step-number">{number}</div>
                                    <h4>{title}</h4>
                                    <p>{description}</p>
                                </div>
                            </div>
                        ))}

                    </div>
                </div>
            </section>

            {/* Call to Action */}
            <section className="landing-cta">
                <div className="container text-center">

                    <h2>Ready to take control of your inventory?</h2>

                    <p>
                        Spend less time managing stock and more time
                        growing your business.
                    </p>

                    <Link
                        to={user ? '/dashboard' : '/register'}
                        className="cta-button"
                    >
                        {user ? 'Open Dashboard' : 'Create Your Free Account'}
                        <i className="bi bi-arrow-right ms-2"></i>
                    </Link>

                </div>
            </section>

            {/* Footer */}
            <footer className="landing-footer">
                <div className="container">

                    <div className="row g-4">

                        <div className="col-lg-6">
                            <h4>
                                <i className="bi bi-box-seam me-2"></i>
                                Stock<span>Smart</span>
                            </h4>

                            <p>Smart Inventory. Smarter Business.</p>
                            <p>
                                A modern inventory and sales management
                                platform for small businesses.
                            </p>
                        </div>

                        <div className="col-6 col-lg-3">
                            <h6>Platform</h6>
                            <a href="#features">Features</a>
                            <a href="#how-it-works">How It Works</a>
                        </div>

                        <div className="col-6 col-lg-3">
                            <h6>Account</h6>
                            <Link to="/login">Sign In</Link>
                            <Link to="/register">Register</Link>
                            <Link to="/dashboard">Dashboard</Link>
                        </div>

                    </div>

                    <div className="footer-bottom">
                        © {new Date().getFullYear()} StockSmart.
                        All rights reserved.
                    </div>

                </div>
            </footer>

        </div>
    );
}