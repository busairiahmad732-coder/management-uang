import { useState } from "react";
import { Icon } from "@iconify/react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

function Login() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [lihatPassword, setLihatPassword] = useState(false);

    const { login } = useAuth();
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();

        const berhasil = login(username, password);

        if (berhasil) {
            navigate("/");
        } else {
            setError("Username atau password salah!");
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-blue-50 p-4">
            <div className="bg-white w-full max-w-md rounded-2xl shadow-lg p-8">

                <div className="text-center mb-8">
                    <div className="bg-blue-100 size-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
                        <Icon icon="solar:wallet-bold" className="text-4xl text-blue-600" />
                    </div>

                    <h1 className="text-2xl font-bold text-gray-800">
                        Admin Login
                    </h1>

                    <p className="text-gray-500 text-sm mt-2">
                        Masuk untuk mengelola transaksi keuangan
                    </p>
                </div>

                <form onSubmit={handleLogin} className="space-y-5">

                    <div>
                        <label className="block text-sm font-medium mb-2">
                            Username
                        </label>

                        <input
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            placeholder="Masukkan username"
                            className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-blue-500"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-2">
                            Password
                        </label>

                        <div className="relative">
                            <input
                                type={lihatPassword ? "text" : "password"}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Masukkan password"
                                className="w-full border border-gray-300 rounded-lg px-4 py-3 pr-12 outline-none focus:border-blue-500"
                                required
                            />

                            <button
                                type="button"
                                onClick={() => setLihatPassword(!lihatPassword)}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"
                            >
                                <Icon icon={lihatPassword ? "solar:eye-closed-bold" : "solar:eye-bold"} className="text-xl" />
                            </button>
                        </div>
                    </div>

                    {error && (
                        <p className="text-sm text-red-600">
                            {error}
                        </p>
                    )}

                    <button
                        type="submit"
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition"
                    >
                        Login
                    </button>

                </form>

                <button
                    onClick={() => navigate("/")}
                    className="w-full mt-4 text-sm text-gray-500 hover:text-blue-600"
                >
                    Kembali sebagai pengunjung
                </button>

            </div>
        </div>
    );
}

export default Login;