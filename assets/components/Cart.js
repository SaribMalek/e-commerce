import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { Trash2, Plus, Minus, CreditCard } from 'lucide-react';

const Cart = () => {
    const { cart, removeFromCart, updateQuantity, totalPrice, clearCart } = useCart();
    const [email, setEmail] = useState('');
    const [coupon, setCoupon] = useState('');
    const [status, setStatus] = useState('');

    const handleCheckout = async () => {
        if (!email) return alert('Please enter your email');

        const res = await fetch('/api/orders', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                email,
                items: cart,
                couponCode: coupon
            })
        });

        if (res.ok) {
            const data = await res.json();
            setStatus(`Order #${data.id} placed successfully!`);
            clearCart();
        } else {
            const err = await res.json();
            alert(err.message || 'Checkout failed');
        }
    };

    if (cart.length === 0 && !status) return <div className="container" style={{ padding: '120px 0' }}>Your cart is empty.</div>;
    if (status) return <div className="container" style={{ padding: '120px 0' }}><h2>{status}</h2></div>;

    return (
        <div className="container" style={{ padding: '120px 0' }}>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>Your Shopping Cart</h2>
            <div className="grid" style={{ gridTemplateColumns: '1fr 350px', alignItems: 'start' }}>
                <div className="glass" style={{ padding: '2rem', borderRadius: '24px' }}>
                    {cart.map(item => (
                        <div key={item.id} style={{ display: 'flex', gap: '1.5rem', marginBottom: '1.5rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '1.5rem' }}>
                            <img src={item.image} style={{ width: '80px', height: '80px', borderRadius: '12px', objectFit: 'cover' }} />
                            <div style={{ flex: 1 }}>
                                <h3 style={{ fontSize: '1.1rem' }}>{item.name}</h3>
                                <p style={{ color: 'var(--text-muted)' }}>${item.price}</p>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                <div className="glass" style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', padding: '4px 12px', borderRadius: '12px' }}>
                                    <button onClick={() => updateQuantity(item.id, -1)} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer' }}><Minus size={16} /></button>
                                    <span>{item.quantity}</span>
                                    <button onClick={() => updateQuantity(item.id, 1)} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer' }}><Plus size={16} /></button>
                                </div>
                                <button onClick={() => removeFromCart(item.id)} style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer' }}><Trash2 size={20} /></button>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="glass" style={{ padding: '2rem', borderRadius: '24px', position: 'sticky', top: '100px' }}>
                    <h3 style={{ marginBottom: '1.5rem' }}>Order Summary</h3>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                        <span>Total Items</span>
                        <span>{cart.length}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', fontSize: '1.25rem', fontWeight: '800' }}>
                        <span>Total Price</span>
                        <span>${totalPrice.toFixed(2)}</span>
                    </div>

                    <div style={{ marginBottom: '1rem' }}>
                        <input
                            type="text"
                            placeholder="Coupon Code"
                            value={coupon}
                            onChange={(e) => setCoupon(e.target.value)}
                            className="glass"
                            style={{ width: '100%', padding: '0.8rem', borderRadius: '12px', color: 'white', marginBottom: '1rem' }}
                        />
                        <input
                            type="email"
                            placeholder="Email Address"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="glass"
                            style={{ width: '100%', padding: '0.8rem', borderRadius: '12px', color: 'white', border: '1px solid var(--primary)' }}
                        />
                    </div>

                    <button
                        onClick={handleCheckout}
                        className="btn btn-primary"
                        style={{ width: '100%', border: 'none', gap: '0.5rem', marginTop: '1rem' }}
                    >
                        <CreditCard size={20} /> Checkout
                    </button>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textAlign: 'center', marginTop: '1rem' }}>
                        Secure payment with Stripe (Mock)
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Cart;
