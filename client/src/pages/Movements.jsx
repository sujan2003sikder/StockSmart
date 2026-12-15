import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';

import api, { getErrorMessage } from '../services/api';

import {
    formatMoney,
    formatNumber,
    formatDateTime,
    rupeesToPaise
} from '../utils/format';

import { CATEGORY_RULES } from '../utils/sku';

const initialForm = {
    type: 'in',
    quantity: '',
    unitCost: '',
    note: ''
};

export default function Movements() {
    const { id } = useParams();

    const [product, setProduct] = useState(null);
    const [movements, setMovements] = useState([]);
    const [filter, setFilter] = useState('');
    const [form, setForm] = useState(initialForm);

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    async function loadMovements() {
        setLoading(true);

        try {
            const { data } = await api.get(
                `/products/${id}/movements`
            );

            setProduct(data.product);
            setMovements(data.movements);
        } catch (err) {
            setError(getErrorMessage(err));
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        loadMovements();
    }, [id]);

    function handleChange(e) {
        const { name, value } = e.target;

        setForm(previous => ({
            ...previous,
            [name]: value
        }));
    }

    function changeType(type) {
        setForm({
            ...initialForm,
            type
        });

        setError('');
        setSuccess('');
    }

    async function handleSubmit(e) {
        e.preventDefault();

        setError('');
        setSuccess('');
        setSaving(true);

        try {
            const quantity = Number(form.quantity);

            if (
                form.quantity.trim() === '' ||
                !Number.isSafeInteger(quantity) ||
                quantity === 0
            ) {
                throw new Error(
                    'Quantity must be a non-zero integer'
                );
            }

            if (form.type !== 'adjustment' && quantity < 0) {
                throw new Error(
                    'Quantity must be positive'
                );
            }

            if (
                form.type === 'sale' &&
                quantity > product.quantity
            ) {
                throw new Error(
                    'Insufficient stock for this sale'
                );
            }

            if (
                form.type === 'adjustment' &&
                product.quantity + quantity < 0
            ) {
                throw new Error(
                    'Adjustment cannot make stock negative'
                );
            }

            const payload = {
                type: form.type,
                quantity,
                note: form.note.trim()
            };

            if (form.type === 'in') {
                payload.unitCost = rupeesToPaise(
                    form.unitCost
                );
            }

            const { data } = await api.post(
                `/products/${id}/movements`,
                payload
            );

            setProduct(data.product);

            setMovements(previous => [
                data.movement,
                ...previous
            ]);

            setSuccess(
                data.message || 'Stock movement recorded successfully'
            );

            setForm({
                ...initialForm,
                type: form.type
            });

            setFilter('');

        } catch (err) {
            setError(getErrorMessage(err));
        } finally {
            setSaving(false);
        }
    }

    const movementLabels = {
        in: 'Stock In',
        sale: 'Sale',
        adjustment: 'Adjustment'
    };

    const movementColors = {
        in: 'success',
        sale: 'primary',
        adjustment: 'warning'
    };

    const filteredMovements = movements.filter(
        movement => !filter || movement.type === filter
    );

    if (loading) {
        return (
            <div className="text-center py-5">
                <div className="spinner-border text-primary"></div>
                <p className="mt-2">Loading stock information...</p>
            </div>
        );
    }

    if (!product) {
        return (
            <div className="alert alert-danger">
                <p>{error || 'Product not found'}</p>

                <Link to="/products" className="btn btn-secondary">
                    Back to Products
                </Link>
            </div>
        );
    }

    const averageCost = product.quantity > 0
        ? product.stockValue / product.quantity
        : 0;

    return (
        <>
            <div className="page-heading">
                <div>
                    <h2 className="fw-bold mb-1">
                        Manage Stock
                    </h2>

                    <p className="text-secondary mb-0">
                        {product.name} | {product.sku}
                    </p>
                </div>

                <Link
                    to="/products"
                    className="btn btn-outline-secondary"
                >
                    <i className="bi bi-arrow-left me-2"></i>
                    Back to Products
                </Link>
            </div>

            {/* Product summary */}

            <div className="row g-3 mb-4">

                {[
                    ['Available Stock',
                        formatNumber(product.quantity),
                        'bi-boxes', 'blue'],

                    ['Inventory Value',
                        formatMoney(product.stockValue),
                        'bi-wallet2', 'teal'],

                    ['Average Unit Cost',
                        formatMoney(averageCost),
                        'bi-calculator', 'purple'],

                    ['Selling Price',
                        formatMoney(product.sellingPrice),
                        'bi-tag', 'green']
                ].map(([label, value, icon, color]) => (
                    <div
                        className="col-6 col-lg-3"
                        key={label}
                    >
                        <div className="stat-card">
                            <div className={`stat-icon ${color}`}>
                                <i className={`bi ${icon}`}></i>
                            </div>

                            <p className="text-secondary mt-3 mb-1">
                                {label}
                            </p>

                            <h4 className="fw-bold mb-0">
                                {value}
                            </h4>
                        </div>
                    </div>
                ))}
            </div>

            {product.quantity < product.lowStockThreshold && (
                <div className="alert alert-warning">
                    <i className="bi bi-exclamation-triangle me-2"></i>
                    Low stock alert! Please consider restocking.
                </div>
            )}

            {error && (
                <div className="alert alert-danger">
                    {error}
                </div>
            )}

            {success && (
                <div className="alert alert-success">
                    {success}
                </div>
            )}

            {/* Record movement */}

            <div className="content-card mb-4">

                <h5 className="fw-bold mb-4">
                    Record Stock Movement
                </h5>

                <div className="row g-2 mb-4">
                    {[
                        ['in', 'Stock In', 'bi-box-arrow-in-down'],
                        ['sale', 'Record Sale', 'bi-cart-check'],
                        ['adjustment', 'Adjustment', 'bi-sliders']
                    ].map(([type, label, icon]) => (
                        <div className="col-12 col-md-4" key={type}>
                            <button
                                type="button"
                                disabled={saving}
                                className={`btn w-100 movement-tab ${
                                    form.type === type
                                        ? 'btn-brand'
                                        : 'btn-outline-secondary'
                                }`}
                                onClick={() => changeType(type)}
                            >
                                <i className={`bi ${icon} me-2`}></i>
                                {label}
                            </button>
                        </div>
                    ))}
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="row g-3">

                        <div className="col-12 col-md-6">
                            <label className="form-label">
                                Quantity
                            </label>

                            <input
                                type="number"
                                name="quantity"
                                className="form-control"
                                min={
                                    form.type === 'adjustment'
                                        ? -product.quantity
                                        : 1
                                }
                                max={
                                    form.type === 'sale'
                                        ? product.quantity
                                        : undefined
                                }
                                step="1"
                                value={form.quantity}
                                onChange={handleChange}
                                required
                            />

                            {form.type === 'adjustment' && (
                                <div className="form-text">
                                    Positive quantity adds stock.
                                    Negative quantity removes stock.
                                </div>
                            )}
                        </div>

                        {form.type === 'in' && (
                            <div className="col-12 col-md-6">
                                <label className="form-label">
                                    Purchase Cost per Unit
                                </label>

                                <div className="input-group">
                                    <span className="input-group-text">
                                        ₹
                                    </span>

                                    <input
                                        type="number"
                                        className="form-control"
                                        name="unitCost"
                                        min="0"
                                        step="0.01"
                                        value={form.unitCost}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>
                        )}

                        {form.type === 'sale' && (
                            <div className="col-12 col-md-6">
                                <label className="form-label">
                                    Selling Price per Unit
                                </label>

                                <input
                                    className="form-control"
                                    value={formatMoney(
                                        product.sellingPrice
                                    )}
                                    readOnly
                                />

                                <div className="form-text">
                                    GST inclusive ({
                                        CATEGORY_RULES[
                                            product.category
                                        ]?.gst
                                    }%)
                                </div>
                            </div>
                        )}

                        <div className="col-12">
                            <label className="form-label">
                                Note (Optional)
                            </label>

                            <textarea
                                className="form-control"
                                name="note"
                                rows="2"
                                value={form.note}
                                onChange={handleChange}
                                placeholder="Enter movement details..."
                            />
                        </div>

                        {form.type === 'sale' &&
                            Number(form.quantity) > 0 && (
                            <div className="col-12">
                                <div className="alert alert-info mb-0">
                                    Estimated Sale Total:{' '}
                                    <strong>
                                        {formatMoney(
                                            Number(form.quantity) *
                                            product.sellingPrice
                                        )}
                                    </strong>
                                </div>
                            </div>
                        )}

                        <div className="col-12">
                            <button
                                className="btn btn-brand"
                                disabled={saving}
                            >
                                <i className="bi bi-check-circle me-2"></i>

                                {saving
                                    ? 'Processing...'
                                    : 'Confirm ' + movementLabels[form.type]}
                            </button>
                        </div>

                    </div>
                </form>
            </div>

            {/* Movement history */}

            <div className="content-card">
                <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">

                    <h5 className="fw-bold mb-0">
                        Movement History
                    </h5>

                    <select
                        className="form-select movement-filter"
                        value={filter}
                        onChange={e => setFilter(e.target.value)}
                    >
                        <option value="">All Movements</option>
                        <option value="in">Stock In</option>
                        <option value="sale">Sales</option>
                        <option value="adjustment">Adjustments</option>
                    </select>
                </div>

                {filteredMovements.length === 0 ? (
                    <div className="empty-state">
                        <i className="bi bi-clock-history"></i>
                        <h5>No movements found</h5>
                        <p>Stock activity will appear here.</p>
                    </div>
                ) : (
                    <div className="table-responsive">
                        <table className="table align-middle">
                            <thead>
                                <tr>
                                    <th>Date & Time (IST)</th>
                                    <th>Type</th>
                                    <th>Quantity</th>
                                    <th>Unit Cost</th>
                                    <th>Unit Price</th>
                                    <th>Taxable</th>
                                    <th>GST</th>
                                    <th>Cost Removed</th>
                                    <th>Profit</th>
                                    <th>Note</th>
                                </tr>
                            </thead>

                            <tbody>
                                {filteredMovements.map(movement => (
                                    <tr key={movement._id}>

                                        <td>
                                            {formatDateTime(
                                                movement.createdAt
                                            )}
                                        </td>

                                        <td>
                                            <span className={
                                                `badge text-bg-${
                                                    movementColors[
                                                        movement.type
                                                    ]
                                                }`
                                            }>
                                                {movementLabels[movement.type]}
                                            </span>
                                        </td>

                                        <td className={
                                            movement.type === 'sale' ||
                                            movement.quantity < 0
                                                ? 'text-danger fw-bold'
                                                : 'text-success fw-bold'
                                        }>
                                            {movement.type === 'sale'
                                                ? '-'
                                                : movement.quantity > 0
                                                    ? '+'
                                                    : ''}

                                            {formatNumber(movement.quantity)}
                                        </td>

                                        <td>
                                            {movement.type === 'in'
                                                ? formatMoney(movement.unitCost)
                                                : '—'}
                                        </td>

                                        <td>
                                            {movement.type === 'sale'
                                                ? formatMoney(movement.unitPrice)
                                                : '—'}
                                        </td>

                                        <td>
                                            {movement.type === 'sale'
                                                ? formatMoney(movement.taxable)
                                                : '—'}
                                        </td>

                                        <td>
                                            {movement.type === 'sale'
                                                ? formatMoney(movement.gst)
                                                : '—'}
                                        </td>

                                        <td>
                                            {formatMoney(movement.costRemoved)}
                                        </td>

                                        <td className={
                                            movement.profit < 0
                                                ? 'text-danger'
                                                : 'text-success'
                                        }>
                                            {movement.type === 'sale'
                                                ? formatMoney(movement.profit)
                                                : '—'}
                                        </td>

                                        <td>
                                            {movement.note || '—'}
                                        </td>

                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </>
    );
}