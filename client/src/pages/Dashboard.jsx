import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

import api, { getErrorMessage } from '../services/api';

import {
    formatMoney,
    formatNumber
} from '../utils/format';

export default function Dashboard() {
    const { user } = useAuth();

    const [stats, setStats] = useState(null);
    const [lowStock, setLowStock] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    async function loadDashboard() {
        setLoading(true);
        setError('');

        try {
            const [dashboard, products] = await Promise.all([
                api.get('/dashboard/stats'),
                api.get('/products?lowStock=true')
            ]);

            setStats(dashboard.data.stats);
            setLowStock(products.data.products);
        } catch (err) {
            setError(getErrorMessage(err));
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        loadDashboard();
    }, []);

    const cards = [
        {
            label: 'Total Products',
            value: formatNumber(stats?.totalProducts),
            icon: 'bi-box-seam',
            color: 'blue'
        },
        {
            label: 'Units in Stock',
            value: formatNumber(stats?.totalUnits),
            icon: 'bi-boxes',
            color: 'purple'
        },
        {
            label: 'Inventory Value',
            value: formatMoney(stats?.totalStockValue),
            icon: 'bi-wallet2',
            color: 'teal'
        },
        {
            label: 'Total Profit',
            value: formatMoney(stats?.totalProfit),
            icon: 'bi-graph-up-arrow',
            color: 'green'
        },
        {
            label: 'Low Stock Products',
            value: formatNumber(stats?.lowStockProducts),
            icon: 'bi-exclamation-triangle',
            color: 'orange'
        },
        {
            label: 'Units Sold (Last 7 Days)',
            value: formatNumber(stats?.unitsSoldLast7Days),
            icon: 'bi-cart-check',
            color: 'blue'
        }
    ];

    return (
        <>
            <div className="dashboard-banner mb-4">
                <div>
                    <p className="mb-1 opacity-75">BUSINESS OVERVIEW</p>

                    <h2 className="fw-bold">
                        Welcome, {user?.name}!
                    </h2>

                    <p className="mb-0">
                        Monitor and manage your inventory in one place.
                    </p>
                </div>

                <Link to="/products/new" className="btn btn-light">
                    <i className="bi bi-plus-lg me-2"></i>
                    Add Product
                </Link>
            </div>

            {error && (
                <div className="alert alert-danger">
                    {error}
                    <button
                        className="btn btn-sm btn-outline-danger ms-2"
                        onClick={loadDashboard}
                    >
                        Retry
                    </button>
                </div>
            )}

            {loading ? (
                <div className="text-center py-5">
                    <div className="spinner-border text-primary"></div>
                    <p className="mt-2">Loading dashboard...</p>
                </div>
            ) : stats && (
                <>
                    <div className="row g-3 mb-4">
                        {cards.map(card => (
                            <div
                                className="col-12 col-sm-6 col-xl-4"
                                key={card.label}
                            >
                                <div className="stat-card">
                                    <div className={`stat-icon ${card.color}`}>
                                        <i className={`bi ${card.icon}`}></i>
                                    </div>

                                    <div className="text-secondary mt-3">
                                        {card.label}
                                    </div>

                                    <h3 className="fw-bold mt-1 mb-0">
                                        {card.value}
                                    </h3>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="content-card">
                        <div className="d-flex flex-wrap justify-content-between align-items-center mb-3 gap-2">
                            <h5 className="fw-bold mb-0">
                                <i className="bi bi-exclamation-triangle text-warning me-2"></i>
                                Low Stock Alerts
                            </h5>

                            <Link
                                to="/products?lowStock=true"
                                className="btn btn-outline-primary btn-sm"
                            >
                                View Products
                            </Link>
                        </div>

                        {lowStock.length === 0 ? (
                            <div className="text-center py-4 text-secondary">
                                <i className="bi bi-check-circle text-success fs-1"></i>
                                <p className="mt-2 mb-0">
                                    All products have sufficient stock.
                                </p>
                            </div>
                        ) : (
                            <div className="table-responsive">
                                <table className="table align-middle">
                                    <thead>
                                        <tr>
                                            <th>Product</th>
                                            <th>SKU</th>
                                            <th>Stock</th>
                                            <th>Threshold</th>
                                            <th>Action</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {lowStock.map(product => (
                                            <tr key={product._id}>
                                                <td>{product.name}</td>
                                                <td>{product.sku}</td>

                                                <td>
                                                    <span className="badge text-bg-danger">
                                                        {product.quantity}
                                                    </span>
                                                </td>

                                                <td>{product.lowStockThreshold}</td>

                                                <td>
                                                    <Link
                                                        to={`/products/${product._id}/movements`}
                                                        className="btn btn-sm btn-brand"
                                                    >
                                                        Restock
                                                    </Link>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                </>
            )}
        </>
    );
}