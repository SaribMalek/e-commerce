import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { ShoppingBag } from 'lucide-react';

const Navbar = () => {
    const { totalItems } = useCart();

    return (
        <nav className="navbar glass">
            <div className="container nav-content">
                <Link to="/" className="logo" style={{ textDecoration: 'none' }}>SymfShop</Link>
                <div className="nav-links">
                    <Link to="/">Home</Link>
                    <Link to="/products">Browse</Link>
                    <a href="/admin">Admin</a>
                    <Link to="/cart" className="btn btn-primary" style={{ gap: '0.8rem' }}>
                        <ShoppingBag size={18} />
                        Cart ({totalItems})
                    </Link>
                </div>
            </div>
        </nav>
    );
};


export default Navbar;
