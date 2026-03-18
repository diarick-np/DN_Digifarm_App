import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const SignupPage: React.FC = () => {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        phoneNumber: '',
        email: '',
        password: '',
        confirmPassword: '',
        agreeToEmails: false,
        agreeToTerms: false,
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value,
        }));
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        console.log('Data pendaftaran:', formData);
        // Tambahkan validasi atau submit API di sini
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 px-4 py-12">
            <div className="w-full max-w-3xl bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 md:p-12 text-gray-900 dark:text-gray-100">
                {/* Header */}
                <header className="mb-10 text-center">
                    <h2 className="text-4xl font-extrabold mb-2">Sign Up</h2>
                    <p className="text-lg font-semibold mb-2">Silahkan buat akun mu!!</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400 max-w-xl mx-auto leading-relaxed">
                        Buat akun berdasarkan informasimu untuk pengalaman yang lebih baik!!
                    </p>
                </header>

                <form className="space-y-8" onSubmit={handleSubmit} noValidate>
                    {/* Grid Inputs */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* First Name */}
                        <div className="flex flex-col">
                            <label htmlFor="firstName" className="mb-1 font-semibold">
                                Nama Depan
                            </label>
                            <input
                                id="firstName"
                                name="firstName"
                                type="text"
                                placeholder="Nama Depan"
                                value={formData.firstName}
                                onChange={handleChange}
                                className="rounded-md border border-gray-300 dark:border-gray-600 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-gray-100"
                                required
                            />
                        </div>

                        {/* Last Name */}
                        <div className="flex flex-col">
                            <label htmlFor="lastName" className="mb-1 font-semibold">
                                Nama Belakang
                            </label>
                            <input
                                id="lastName"
                                name="lastName"
                                type="text"
                                placeholder="Nama Belakang"
                                value={formData.lastName}
                                onChange={handleChange}
                                className="rounded-md border border-gray-300 dark:border-gray-600 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-gray-100"
                                required
                            />
                        </div>

                        {/* Phone Number */}
                        <div className="flex flex-col">
                            <label htmlFor="phoneNumber" className="mb-1 font-semibold">
                                Nomor Handphone
                            </label>
                            <input
                                id="phoneNumber"
                                name="phoneNumber"
                                type="tel"
                                placeholder="Nomor Handphone"
                                value={formData.phoneNumber}
                                onChange={handleChange}
                                className="rounded-md border border-gray-300 dark:border-gray-600 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-gray-100"
                                required
                            />
                        </div>

                        {/* Email */}
                        <div className="flex flex-col">
                            <label htmlFor="email" className="mb-1 font-semibold">
                                Email
                            </label>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                placeholder="Email"
                                value={formData.email}
                                onChange={handleChange}
                                className="rounded-md border border-gray-300 dark:border-gray-600 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-gray-100"
                                required
                            />
                        </div>

                        {/* Password */}
                        <div className="flex flex-col">
                            <label htmlFor="password" className="mb-1 font-semibold">
                                Password
                            </label>
                            <input
                                id="password"
                                name="password"
                                type="password"
                                placeholder="Password"
                                value={formData.password}
                                onChange={handleChange}
                                className="rounded-md border border-gray-300 dark:border-gray-600 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-gray-100"
                                required
                                minLength={6}
                            />
                        </div>

                        {/* Confirm Password */}
                        <div className="flex flex-col">
                            <label htmlFor="confirmPassword" className="mb-1 font-semibold">
                                Confirm Password
                            </label>
                            <input
                                id="confirmPassword"
                                name="confirmPassword"
                                type="password"
                                placeholder="Confirm password"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                className="rounded-md border border-gray-300 dark:border-gray-600 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-gray-100"
                                required
                                minLength={6}
                            />
                        </div>
                    </div>

                    {/* Submit Button */}
                    <div className="pt-6">
                        <button
                            type="submit"
                            className="w-full md:w-1/3 py-3 px-4 bg-blue-600 hover:bg-blue-700 focus:ring-4 focus:ring-blue-300 text-white font-semibold rounded-md transition"
                        >
                            Buat Akun
                        </button>
                    </div>

                    {/* Login Link */}
                    <div className="pt-4 text-center text-gray-700 dark:text-gray-300 text-sm">
                        Sudah punya akun?{' '}
                        <Link
                            to="/"
                            className="text-blue-600 dark:text-blue-400 font-semibold hover:underline focus:outline-none"
                        >
                            Log in
                        </Link>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default SignupPage;