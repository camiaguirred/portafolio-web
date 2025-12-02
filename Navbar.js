import React from "react";
import { NavLink } from "react-router-dom";

const links = [
    { to: "/", label: "Home" },
    { to: "/about", label: "About" },
    { to: "/projects", label: "Projects" },
    { to: "/contact", label: "Contact" },
];

export default function Navbar() {
    return (
        <header className="navbar">
            <div className="navbar-inner">
                <div className="navbar-left">DISEÑO CAMILA AGUIRRE</div>

                <nav className="navbar-links" role="navigation" aria-label="Main">
                    {links.map(({ to, label }) => (
                        <NavLink
                            key={to}
                            to={to}
                            className={({ isActive }) =>
                                "nav-link" + (isActive ? " nav-link-active" : "")
                            }
                        >
                            {label}
                        </NavLink>
                    ))}
                </nav>
            </div>
        </header>
    );
}