import { useEffect, useState } from 'react';
import { Link, useSearchParams, useLocation } from 'react-router-dom';

import api, { getErrorMessage } from '../services/api';
import { formatMoney, formatNumber } from '../utils/format';
import { CATEGORIES } from '../utils/sku';

export default function Products() {
    const [searchParams, setSearchParams] = useSearchParams();
    const location = useLocation();

    const search = searchParams.get('search') || '';
    const category = searchParams.get('category') || '';
    const lowStock = searchParams.get('lowStock') === 'true';

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(
        location.state?.message || ''
    );
    const [deleting, setDeleting] = useState(null);
    const [refresh, setRefresh] = useState(0);

    function updateFilter(name, value) {
        const params = new URLSearchParams(searchParams);

        if (value) {
            params.set(name, value);
        } else {
            params.delete(name);
        }

        setSearchParams(params, { replace: true });
    }

    useEffect(() => {
        const controller = new AbortController();

        setLoading(true);
        setError('');

        const timer = setTimeout(async () => {
            try {
                const { data } = await api.get('/products', {
                    params: {
                        search: search || undefined,
                        category: category || undefined,
                        lowStock: lowStock ? 'true' : undefined
                    },
                    signal: controller.signal
                });

                if (!controller.signal.aborted) {
                    setProducts(data.products);
                }
            } catch (err) {
                if (!controller.signal.aborted) {
                    setError(getErrorMessage(err));
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }, 250);

        return () => {
            clearTimeout(timer);
            controller.abort();
        };
    }, [search, category, lowStock, refresh]);

    async function deleteProduct(product) {
        const confirmed = window.confirm(
            `Delete "${product.name}" and all its movement history? This cannot be undone.`
        );

        if (!confirmed) return;

        setDeleting(product._id);
        setError('');
        setSuccess('');

        try {
            await api.delete(`/products/${product._id}`);

            setSuccess('Product deleted successfully');
            setRefresh(value => value + 1);
        } catch (err) {
            setError(getErrorMessage(err));
        } finally {
            setDeleting(null);
        }
    }

    return (
        <>
            <div className="page-heading">
                <div>
                    <h2 className="fw-bold mb-1">Products</h2>
                    <p className="text-secondary mb-0">
                        Manage your inventory and product catalogue
                    </p>
                </div>

                <Link to="/products/new" className="btn btn-brand">
                    <i className="bi bi-plus-lg me-2"></i>
                    Add Product
                </Link>
            </div>

            {error && (
                <div className="alert alert-danger">
                    {error}
                    <button
                        className="btn btn-sm btn-outline-danger ms-2"
                        onClick={() => setRefresh(v => v + 1)}
                    >
                        Retry
                    </button>
                </div>
            )}

            {success && (
                <div className="alert alert-success">
                    {success}
                </div>
            )}

            <div className="content-card mb-4">
                <div className="row g-3 align-items-end">

                    <div className="col-12 col-md-5">
                        <label className="form-label">
                            Search Products
                        </label>

                        <div className="input-group">
                            <span className="input-group-text">
                                <i className="bi bi-search"></i>
                            </span>

                            <input
                                className="form-control"
                                placeholder="Search name or SKU..."
                                value={search}
                                onChange={e =>
                                    updateFilter('search', e.target.value)
                                }
                            />
                        </div>
                    </div>

                    <div className="col-12 col-md-4">
                        <label className="form-label">Category</label>

                        <select
                            className="form-select"
                            value={category}
                            onChange={e =>
                                updateFilter('category', e.target.value)
                            }
                        >
                            <option value="">All Categories</option>

                            {CATEGORIES.map(item => (
                                <option key={item}>{item}</option>
                            ))}
                        </select>
                    </div>

                    <div className="col-12 col-md-3">
                        <div className="form-check mb-2">
                            <input
                                className="form-check-input"
                                type="checkbox"
                                id="lowStock"
                                checked={lowStock}
                                onChange={e =>
                                    updateFilter(
                                        'lowStock',
                                        e.target.checked ? 'true' : ''
                                    )
                                }
                            />

                            <label
                                className="form-check-label"
                                htmlFor="lowStock"
                            >
                                Low stock only
                            </label>
                        </div>
                    </div>
                </div>
            </div>

            <div className="content-card">

                <h5 className="fw-bold mb-4">
                    Product Catalogue ({products.length})
                </h5>

                {loading ? (
                    <div className="text-center py-5">
                        <div className="spinner-border text-primary"></div>
                        <p className="mt-2">Loading products...</p>
                    </div>
                ) : error ? (
                    <p className="text-secondary">
                        Unable to load the latest products.
                    </p>
                ) : products.length === 0 ? (
                    <div className="empty-state">
                        <i className="bi bi-box-seam"></i>
                        <h5>No products found</h5>
                        <p>Add a product or change your filters.</p>

                        <Link
                            to="/products/new"
                            className="btn btn-brand"
                        >
                            Add Product
                        </Link>
                    </div>
                ) : (
                    <div className="table-responsive">
                        <table className="table align-middle">
                            <thead>
                                <tr>
                                    <th>Product</th>
                                    <th>SKU</th>
                                    <th>Category</th>
                                    <th>Selling Price</th>
                                    <th>Quantity</th>
                                    <th>Stock Value</th>
                                    <th>Status</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {products.map(product => {
                                    const isLow =
                                        product.quantity <
                                        product.lowStockThreshold;

                                    return (
                                        <tr key={product._id}>
                                            <td className="fw-semibold">
                                                {product.name}
                                            </td>

                                            <td>
                                                <code>{product.sku}</code>
                                            </td>

                                            <td>{product.category}</td>

                                            <td>
                                                {formatMoney(product.sellingPrice)}
                                            </td>

                                            <td>
                                                {formatNumber(product.quantity)}
                                            </td>

                                            <td>
                                                {formatMoney(product.stockValue)}
                                            </td>

                                            <td>
                                                <span className={
                                                    `badge ${isLow
                                                        ? 'text-bg-danger'
                                                        : 'text-bg-success'}`
                                                }>
                                                    {isLow ? 'Low Stock' : 'In Stock'}
                                                </span>
                                            </td>

                                            <td>
                                                <div className="d-flex gap-2">
                                                    <Link
                                                        to={`/products/${product._id}/movements`}
                                                        className="btn btn-sm btn-brand"
                                                    >
                                                        Stock
                                                    </Link>

                                                    <Link
                                                        to={`/products/${product._id}/edit`}
                                                        className="btn btn-sm btn-outline-primary"
                                                        title="Edit product"
                                                        aria-label="Edit product"
                                                    >
                                                        <i className="bi bi-pencil"></i>
                                                    </Link>

                                                    <button
                                                        className="btn btn-sm btn-outline-danger"
                                                        title="Delete product"
                                                        aria-label="Delete product"
                                                        disabled={deleting !== null}
                                                        onClick={() =>
                                                            deleteProduct(product)
                                                        }
                                                    >
                                                        <i className="bi bi-trash"></i>
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </>
    );
}