import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import api, { getErrorMessage } from '../services/api';

import {
    formatMoney,
    formatNumber,
    formatDateTime
} from '../utils/format';

const emptyTotals = {
    quantity: 0,
    taxable: 0,
    gst: 0,
    profit: 0,
    lineTotal: 0,
    costRemoved: 0
};

export default function Sales() {
    const [sales, setSales] = useState([]);
    const [totals, setTotals] = useState(emptyTotals);

    const [from, setFrom] = useState('');
    const [to, setTo] = useState('');

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    async function loadSales(start = '', end = '') {
        setError('');

        if (start && end && start > end) {
            setError('From date cannot be after To date');
            return;
        }

        setLoading(true);

        try {
            const { data } = await api.get('/sales', {
                params: {
                    from: start || undefined,
                    to: end || undefined
                }
            });

            setSales(data.sales);
            setTotals(data.totals);
        } catch (err) {
            setError(getErrorMessage(err));
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        loadSales();
    }, []);

    function handleFilter(e) {
        e.preventDefault();
        loadSales(from, to);
    }

    function resetFilters() {
        setFrom('');
        setTo('');
        loadSales();
    }

    const cards = [
        {
            label: 'Total Sales',
            value: formatMoney(totals.lineTotal),
            icon: 'bi-cash-stack',
            color: 'blue'
        },
        {
            label: 'Taxable Revenue',
            value: formatMoney(totals.taxable),
            icon: 'bi-receipt',
            color: 'teal'
        },
        {
            label: 'GST Collected',
            value: formatMoney(totals.gst),
            icon: 'bi-percent',
            color: 'orange'
        },
        {
            label: 'Cost of Goods Sold',
            value: formatMoney(totals.costRemoved),
            icon: 'bi-wallet2',
            color: 'purple'
        },
        {
            label: 'Total Profit',
            value: formatMoney(totals.profit),
            icon: 'bi-graph-up-arrow',
            color: 'green'
        },
        {
            label: 'Units Sold',
            value: formatNumber(totals.quantity),
            icon: 'bi-cart-check',
            color: 'blue'
        }
    ];

    return (
        <>
            <div className="page-heading">
                <div>
                    <h2 className="fw-bold mb-1">
                        Sales Report
                    </h2>

                    <p className="text-secondary mb-0">
                        Track sales, GST and business profitability
                    </p>
                </div>

                <Link
                    to="/products"
                    className="btn btn-brand"
                >
                    <i className="bi bi-cart-plus me-2"></i>
                    Record Sale
                </Link>
            </div>

            {error && (
                <div className="alert alert-danger">
                    {error}
                </div>
            )}

            {/* Date filters */}

            <div className="content-card mb-4">
                <h5 className="fw-bold mb-3">
                    <i className="bi bi-funnel me-2"></i>
                    Filter Sales
                </h5>

                <form onSubmit={handleFilter}>
                    <div className="row g-3 align-items-end">

                        <div className="col-12 col-md-4">
                            <label className="form-label">
                                From Date
                            </label>

                            <input
                                type="date"
                                className="form-control"
                                value={from}
                                onChange={e =>
                                    setFrom(e.target.value)
                                }
                            />
                        </div>

                        <div className="col-12 col-md-4">
                            <label className="form-label">
                                To Date
                            </label>

                            <input
                                type="date"
                                className="form-control"
                                value={to}
                                onChange={e =>
                                    setTo(e.target.value)
                                }
                            />
                        </div>

                        <div className="col-12 col-md-4">
                            <div className="d-flex gap-2">

                                <button
                                    className="btn btn-brand flex-grow-1"
                                    disabled={loading}
                                >
                                    Apply Filters
                                </button>

                                <button
                                    type="button"
                                    className="btn btn-outline-secondary"
                                    onClick={resetFilters}
                                    disabled={loading}
                                >
                                    Reset
                                </button>

                            </div>
                        </div>

                    </div>

                    <div className="form-text mt-3">
                        <i className="bi bi-clock me-1"></i>
                        All dates are calculated in Indian Standard Time
                        (IST). Both selected dates are inclusive.
                    </div>
                </form>
            </div>

            {loading ? (
                <div className="text-center py-5">
                    <div className="spinner-border text-primary"></div>
                    <p className="mt-2">Loading sales report...</p>
                </div>
            ) : (
                <>
                    {/* Financial summary */}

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

                                    <p className="text-secondary mt-3 mb-1">
                                        {card.label}
                                    </p>

                                    <h3 className={`fw-bold mb-0 ${
                                        card.label === 'Total Profit' &&
                                        totals.profit < 0
                                            ? 'text-danger'
                                            : ''
                                    }`}>
                                        {card.value}
                                    </h3>

                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Sales transactions */}

                    <div className="content-card">

                        <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
                            <h5 className="fw-bold mb-0">
                                Sales Transactions
                            </h5>

                            <span className="badge text-bg-light">
                                {formatNumber(sales.length)} Transactions
                            </span>
                        </div>

                        {sales.length === 0 ? (
                            <div className="empty-state">
                                <i className="bi bi-receipt"></i>

                                <h5>No sales found</h5>

                                <p>
                                    Record a sale or change the selected dates.
                                </p>

                                <Link
                                    to="/products"
                                    className="btn btn-brand"
                                >
                                    Go to Products
                                </Link>
                            </div>
                        ) : (
                            <div className="table-responsive">

                                <table className="table align-middle sales-table">

                                    <thead>
                                        <tr>
                                            <th>Date & Time (IST)</th>
                                            <th>Product</th>
                                            <th>SKU</th>
                                            <th>Quantity</th>
                                            <th>Unit Price</th>
                                            <th>Total Sales</th>
                                            <th>Taxable</th>
                                            <th>GST</th>
                                            <th>Cost Removed</th>
                                            <th>Profit</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {sales.map(sale => (
                                            <tr key={sale._id}>

                                                <td>
                                                    {formatDateTime(
                                                        sale.createdAt
                                                    )}
                                                </td>

                                                <td className="fw-semibold">
                                                    {sale.product?.name ||
                                                        'Unknown Product'}
                                                </td>

                                                <td>
                                                    <code>
                                                        {sale.product?.sku || '—'}
                                                    </code>
                                                </td>

                                                <td>
                                                    {formatNumber(sale.quantity)}
                                                </td>

                                                <td>
                                                    {formatMoney(sale.unitPrice)}
                                                </td>

                                                <td>
                                                    {formatMoney(sale.lineTotal)}
                                                </td>

                                                <td>
                                                    {formatMoney(sale.taxable)}
                                                </td>

                                                <td>
                                                    {formatMoney(sale.gst)}
                                                </td>

                                                <td>
                                                    {formatMoney(sale.costRemoved)}
                                                </td>

                                                <td className={
                                                    sale.profit < 0
                                                        ? 'text-danger fw-semibold'
                                                        : 'text-success fw-semibold'
                                                }>
                                                    {formatMoney(sale.profit)}
                                                </td>

                                            </tr>
                                        ))}
                                    </tbody>

                                    <tfoot>
                                        <tr>
                                            <td colSpan="3">
                                                Total
                                            </td>

                                            <td>
                                                {formatNumber(totals.quantity)}
                                            </td>

                                            <td>—</td>

                                            <td>
                                                {formatMoney(totals.lineTotal)}
                                            </td>

                                            <td>
                                                {formatMoney(totals.taxable)}
                                            </td>

                                            <td>
                                                {formatMoney(totals.gst)}
                                            </td>

                                            <td>
                                                {formatMoney(totals.costRemoved)}
                                            </td>

                                            <td>
                                                {formatMoney(totals.profit)}
                                            </td>
                                        </tr>
                                    </tfoot>

                                </table>
                            </div>
                        )}
                    </div>
                </>
            )}
        </>
    );
}
