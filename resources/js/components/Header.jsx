import React from 'react';
import { createRoot } from 'react-dom/client';

function Header() {
    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
            <div className="container">
                <a className="navbar-brand" href="#">Minha Loja de Roupas</a>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav ms-auto">
                        <li className="nav-item">
                            <a className="nav-link active" href="#">Home</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link" href="#">Produtos</a>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
}

const container = document.getElementById('header');
if (container) {
    const root = createRoot(container);
    root.render(<Header />);
}
