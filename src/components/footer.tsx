import React from 'react';

const Footer: React.FC = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-slate-900 text-white py-8">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row justify-between items-center border-b border-slate-700 pb-6">
                    {/* Brand/Logo */}
                    <div className="mb-4 md:mb-0">
                        <h2 className="text-xl font-bold">My App Name</h2>
                        <p className="text-slate-400 text-sm">Membangun solusi digital yang andal.</p>
                    </div>

                    {/* Links Sederhana */}
                    <div className="flex space-x-6">
                        <a href="#" className="text-slate-400 hover:text-white transition">Tentang Kami</a>
                        <a href="#" className="text-slate-400 hover:text-white transition">Kontak</a>
                        <a href="#" className="text-slate-400 hover:text-white transition">Privasi</a>
                    </div>
                </div>

                {/* Copyright */}
                <div className="mt-6 text-center text-slate-500 text-sm">
                    &copy; {currentYear} Nama Perusahaan Anda. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;