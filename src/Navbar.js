// src/components/Navbar.js
import React from 'react';
import { NavLink } from 'react-router-dom';

const Navbar = () => {
    // Style for active link
    const activeStyle = ({ isActive }) => ({
        color: isActive ? 'blue' : 'black',
        textDecoration: 'none',
        margin: '0 10px',
    });

    return (
        <nav style={{ marginBottom: '20px' }}>
            <NavLink to="/" style={activeStyle}>
                Home
            </NavLink>
            <NavLink to="/counter" style={activeStyle}>
                Counter
            </NavLink>
            <NavLink to="/increment" style={activeStyle}>
                Increment
            </NavLink>
            <NavLink to="/hoc" style={activeStyle}>
                HOC
            </NavLink>
            <NavLink to="/todo" style={activeStyle}>
                Todo
            </NavLink>
            <NavLink to="/todonew" style={activeStyle}>
                Todo New
            </NavLink>
        </nav>
    );
};

export default Navbar;