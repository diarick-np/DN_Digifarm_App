import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './navbar';
import Footer from './Footer';

const Layout: React.FC = () => {
    return (
        <div className="flex min-h-screen flex-col">
            <Navbar />

            {/* Container utama untuk konten halaman */}
            <main className="flex-grow container mx-auto px-4 py-8">
                <Outlet />
            </main>

            <Footer />
        </div>
    );
};

export default Layout;