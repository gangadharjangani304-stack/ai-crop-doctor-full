import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);

    return (
        <nav style={{ display: 'flex', justifyContent: 'space-between', padding: '15px', backgroundColor: '#2e7d32', color: 'white' }}>
            <h2 style={{ margin: 0 }}>🌱 Crop Doctor</h2>
            <div>
                {user ? (
                    <button onClick={logout} style={{ padding: '5px 10px', cursor: 'pointer' }}>Logout</button>
                ) : (
                    <span>Please Login</span>
                )}
            </div>
        </nav>
    );
};

export default Navbar;