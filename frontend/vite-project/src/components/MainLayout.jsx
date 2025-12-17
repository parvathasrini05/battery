import React from 'react';
import Navbar from './Navbar'; // Your existing Navbar
import { Outlet } from 'react-router-dom';

const MainLayout = () => {
    return (
        <div className="min-h-screen flex flex-col bg-gray-50">
            {/* The Navbar stays at the top on all pages */}
            <Navbar />

            {/* Main content area where different pages will load */}
            <main className="flex-grow">
                <Outlet />
            </main>

            {/* Static Footer for all pages */}
            <footer className="bg-white border-t py-8 mt-auto">
                <div className="max-auto px-4 text-center text-gray-500">
                    <p>© 2025 SunPower Battery Shop. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
};

export default MainLayout;