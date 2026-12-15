import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';

import api, { getErrorMessage } from '../services/api';

import {
    CATEGORY_RULES,
    CATEGORIES,
    generateSKU,
    validateSKU
} from '../utils/sku';

import { rupeesToPaise } from '../utils/format';

export default function ProductForm() {
    const { id } = useParams();
    const navigate = useNavigate();

    const isEdit = Boolean(id);

    const [form, setForm] = useState({
        name: '',
        sku: '',
        category: 'Electronics',
        sellingPrice: '',
        lowStockThreshold: '5'
    });

    const [digits, setDigits] = useState('');
    const [loading, setLoading] = useState(isEdit);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');
    const [loadFailed, setLoadFailed] = useState(false);

    useEffect(() => {
        if (!id) return;

        api.get(`/products/${id}`)
            .then(({ data }) => {
                const product = data.product;

                setForm({
                    name: product.name,
                    sku: product.sku,
                    category: product.category,
                    sellingPrice: (
                        product.sellingPrice / 100
                    ).toFixed(2),
                    lowStockThreshold: String(
                        product.lowStockThreshold
                    )
                });

                setDigits(product.sku.split('-')[1]);
            })
            .catch(err => {
                setError(getErrorMessage(err));
                setLoadFailed(true);
            })
            .finally(() => setLoading(false));
    }, [id]);

    function handleChange(e) {
        const { name, value } = e.target;

        setForm(previous => ({
            ...previous,
            [name]: value,
            ...(name === 'category'
                ? { sku: generateSKU(value, digits) }
                : {})
        }));
    }

    function handleGenerate() {
        const sku = generateSKU(form.category, digits);

        if (!sku) {
            setError('Enter exactly four numeric digits');
            return;
        }

        setForm(previous => ({
            ...previous,
            sku
        }));

        setError('');
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setError('');
        setSaving(true);

        try {
            if (!form.name.trim()) {
                throw new Error('Product name is required');
            }

            if (!validateSKU(form.sku, form.category)) {
                throw new Error(
                    'Invalid SKU format, category prefix or checksum'
                );
            }

            const threshold = Number(form.lowStockThreshold);

            if (
                form.lowStockThreshold.trim() === '' ||
                !Number.isSafeInteger(threshold) ||
                threshold < 0
            ) {
                throw new Error(
                    'Low stock threshold must be a non-negative integer'
                );
            }

            const payload = {
                name: form.name.trim(),
                sku: form.sku,
                category: form.category,
                sellingPrice: rupeesToPaise(form.sellingPrice),
                lowStockThreshold: threshold
            };

            if (isEdit) {
                await api.put(`/products/${id}`, payload);
            } else {
                await api.post('/products', payload);
            }

            navigate('/products', {
                state: {
                    message: isEdit
                        ? 'Product updated successfully'
                        : 'Product created successfully'
                }
            });

        } catch (err) {
            setError(getErrorMessage(err));
        } finally {
            setSaving(false);
        }
    }

    if (loading) {
        return (
            <div className="text-center py-5">
                <div className="spinner-border text-primary"></div>
            </div>
        );
    }

    return (
        <>
            <div className="page-heading">
                <div>
                    <h2 className="fw-bold">
                        {isEdit ? 'Edit Product' : 'Add Product'}
                    </h2>

                    <p className="text-secondary mb-0">
                        Configure product details and pricing
                    </p>
                </div>

                <Link
                    to="/products"
                    className="btn btn-outline-secondary"
                >
                    <i className="bi bi-arrow-left me-2"></i>
                    Back
                </Link>
            </div>

            <div className="content-card form-card">

                {error && (
                    <div className="alert alert-danger">{error}</div>
                )}

                {!loadFailed && (
                    <form onSubmit={handleSubmit}>

                        <div className="mb-3">
                            <label className="form-label">
                                Product Name
                            </label>

                            <input
                                className="form-control"
                                name="name"
                                value={form.name}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Category</label>

                            <select
                                className="form-select"
                                name="category"
                                value={form.category}
                                onChange={handleChange}
                            >
                                {CATEGORIES.map(category => (
                                    <option key={category}>
                                        {category}
                                    </option>
                                ))}
                            </select>

                            <div className="form-text">
                                Applicable GST: {
                                    CATEGORY_RULES[form.category].gst
                                }%
                            </div>
                        </div>

                        <div className="sku-generator mb-3">
                            <h6 className="fw-bold">
                                <i className="bi bi-upc-scan me-2"></i>
                                Smart SKU Generator
                            </h6>

                            <div className="input-group">
                                <input
                                    className="form-control"
                                    placeholder="Enter 4 digits, e.g. 0042"
                                    inputMode="numeric"
                                    maxLength={4}
                                    value={digits}
                                    onChange={e => setDigits(
                                        e.target.value.replace(/\D/g, '')
                                    )}
                                />

                                <button
                                    type="button"
                                    className="btn btn-brand"
                                    onClick={handleGenerate}
                                >
                                    Generate
                                </button>
                            </div>

                            <small className="text-secondary">
                                Automatically calculates the SKU checksum.
                            </small>
                        </div>

                        <div className="mb-3">
                            <label className="form-label">SKU</label>

                            <input
                                className={`form-control ${
                                    form.sku
                                        ? validateSKU(form.sku, form.category)
                                            ? 'is-valid'
                                            : 'is-invalid'
                                        : ''
                                }`}
                                name="sku"
                                value={form.sku}
                                onChange={handleChange}
                                placeholder="ELE-0042-3"
                                required
                            />

                            <div className="invalid-feedback">
                                Invalid SKU for the selected category.
                            </div>
                        </div>

                        <div className="mb-3">
                            <label className="form-label">
                                Selling Price (GST inclusive)
                            </label>

                            <div className="input-group">
                                <span className="input-group-text">₹</span>

                                <input
                                    type="number"
                                    className="form-control"
                                    name="sellingPrice"
                                    min="0"
                                    step="0.01"
                                    value={form.sellingPrice}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </div>

                        <div className="mb-4">
                            <label className="form-label">
                                Low Stock Threshold
                            </label>

                            <input
                                type="number"
                                className="form-control"
                                name="lowStockThreshold"
                                min="0"
                                step="1"
                                value={form.lowStockThreshold}
                                onChange={handleChange}
                                required
                            />

                            <div className="form-text">
                                An alert appears when stock falls below this value.
                            </div>
                        </div>

                        <div className="alert alert-info">
                            <i className="bi bi-info-circle me-2"></i>
                            Stock quantity and inventory value can only be
                            changed through stock movements.
                        </div>

                        <div className="d-flex flex-wrap gap-2">
                            <button
                                className="btn btn-brand"
                                disabled={saving}
                            >
                                {saving
                                    ? 'Saving...'
                                    : isEdit
                                        ? 'Save Changes'
                                        : 'Create Product'}
                            </button>

                            <Link
                                to="/products"
                                className="btn btn-outline-secondary"
                            >
                                Cancel
                            </Link>
                        </div>
                    </form>
                )}
            </div>
        </>
    );
}