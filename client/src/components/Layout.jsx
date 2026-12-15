import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';

export default function Layout() {
    return (
        <div className="app-layout">
            <Navbar />

            <main className="container-fluid px-3 px-lg-4 py-4 flex-grow-1">
                <Outlet />
            </main>

            <footer className="app-footer">
                StockSmart © {new Date().getFullYear()} |
                Smart Inventory Management System
            </footer>
        </div>
    );
}