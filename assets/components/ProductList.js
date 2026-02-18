import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { ShoppingCart } from 'lucide-react';

const ProductList = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const { addToCart } = useCart();

    useEffect(() => {
        fetch('/api/products')
            .then(res => res.json())
            .then(data => {
                setProducts(data);
                setLoading(false);
            });
    }, []);

    if (loading) return <div className="container" style={{ padding: '100px 0' }}>Loading products...</div>;

    return (
        <section className="features">
            <div className="container">
                <h2 style={{ marginBottom: '2rem', fontSize: '2.5rem' }}>Our Products</h2>
                <div className="grid">
                    {products.map(product => (
                        <div key={product.id} className="card glass">
                            {product.image && (
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    style={{ width: '100%', borderRadius: '12px', marginBottom: '1.5rem', aspectRatio: '1/1', objectFit: 'cover' }}
                                />
                            )}
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                                <span className="glass" style={{ padding: '4px 12px', borderRadius: '99px', fontSize: '0.8rem' }}>
                                    {product.category.name}
                                </span>
                                <span style={{ fontWeight: '700', color: 'var(--primary)' }}>${product.price}</span>
                            </div>
                            <h3>{product.name}</h3>
                            <p style={{ fontSize: '0.9rem', marginBottom: '1.5rem' }}>{product.description}</p>
                            <button
                                onClick={() => addToCart(product)}
                                className="btn btn-primary"
                                style={{ width: '100%', border: 'none', gap: '0.5rem' }}
                            >
                                <ShoppingCart size={20} /> Add to Cart
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ProductList;
