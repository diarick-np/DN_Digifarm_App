import { Link } from 'react-router-dom';
import bgLogin from '../../assets/farm_Login.jpg';
import { useState } from 'react';
import { loginUser } from '../../services/register';
import { useNavigate } from 'react-router-dom';

const LoginPage = () => {
    const [email, setEmail] = useState<string>('');
    const [password, setPassword] = useState<string>('');
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const data = await loginUser(email, password);
            if (data.data) {
                localStorage.setItem('token', data.data);

                navigate('/home');
            }

            localStorage.setItem('token', data.data);
        } catch (error: any) {
            alert(error.response?.data?.message || "Login Gagal");
        }
    };

    return (
        // Container utama: h-screen dan w-full memastikan memenuhi seluruh layar
        <div className="flex h-screen w-full font-sans bg-white overflow-hidden">

            {/* BAGIAN KIRI: Gambar Penuh */}
            <div className="hidden lg:flex w-1/2 relative">
                {/* Gambar diatur agar menutupi seluruh div (object-cover) */}
                <img
                    src={bgLogin}
                    alt="Background"
                    className="absolute inset-0 w-full h-full object-cover"
                />

                {/* Overlay gelap agar teks tetap terbaca meskipun gambar terang */}
                <div className="absolute inset-0 bg-black/30"></div>

                {/* Konten Teks di atas Gambar */}
                <div className="relative z-10 flex flex-col justify-center items-center w-full p-12 text-white">
                    <div className="max-w-md space-y-6">
                        <h1 className="text-5xl font-bold leading-tight drop-shadow-md">
                            Mulai Perjalanan Digital Anda.
                        </h1>
                        <p className="text-lg opacity-90 drop-shadow-md">
                            Bergabunglah dengan komunitas kami dan kelola proyek Anda dengan lebih cerdas.
                        </p>
                    </div>
                </div>
            </div>

            {/* BAGIAN KANAN: Form Login */}
            <div className="w-full lg:w-1/2 flex flex-col justify-center items-center px-8 md:px-16 bg-gray-50 dark:bg-gray-900">
                <div className="w-full max-w-md space-y-8">

                    {/* Header Form */}
                    <div className="text-center lg:text-left">
                        <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-300">Selamat Datang Kembali</h2>
                        <p className="text-gray-500 mt-2 dark:text-gray-300">Silakan masukkan detail akun Anda</p>
                    </div>

                    {/* Form */}
                    <form className="space-y-6" onSubmit={handleSubmit}>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Email</label>
                            <input
                                type="email"
                                placeholder="nama@email.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                className="mt-1 w-full px-4 py-3 bg-gray-50 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition text-black"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Password</label>
                            <input
                                type="password"
                                placeholder="Masukkan password Anda"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                className="mt-1 w-full px-4 py-3 bg-gray-50 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition text-black"
                            />
                        </div>

                        <div className="flex items-center justify-between text-sm">
                            <label className="flex items-center cursor-pointer">
                                <input type="checkbox" className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 w-4 h-4" />
                                <span className="ml-2 text-gray-600 dark:text-gray-300">Ingat saya</span>
                            </label>
                            <a href="#" className="text-blue-600 font-semibold hover:underline">Lupa Password?</a>
                        </div>

                        <button type="submit" className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg transition duration-300 shadow-lg active:scale-[0.98]">
                            Masuk
                        </button>
                    </form>

                    <p className="text-center text-sm text-gray-600 dark:text-gray-300">
                        Belum punya akun?{' '}
                        <Link
                            to="/signup"
                            className="text-blue-600 font-bold hover:underline"
                        >
                            Daftar sekarang
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;