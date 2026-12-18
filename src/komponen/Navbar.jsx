
import { Icon } from "@iconify/react";
import { useEffect, useRef, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

function Navbar({ setMobileOpen, setSidebarKecil }) {
    const [profilTampil, setProfilTampil] = useState(false);
    const profilRef = useRef(null);

    const { isAdmin, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        setProfilTampil(false);
        navigate("/");
    };

    useEffect(() => {
        const tutupKlikLuar = (event) => {
            if (
                profilRef.current &&
                !profilRef.current.contains(event.target)
            ) {
                setProfilTampil(false);
            }
        };

        const tutupScroll = () => {
            setProfilTampil(false);
        };

        document.addEventListener("mousedown", tutupKlikLuar);
        window.addEventListener("scroll", tutupScroll);

        return () => {
            document.removeEventListener("mousedown", tutupKlikLuar);
            window.removeEventListener("scroll", tutupScroll);
        };
    }, []);

    return (
        <header className="sticky top-0 z-30 h-20 bg-white border-b border-gray-100 flex items-center justify-between px-4 sm:px-6 lg:px-8">

            <div className="flex items-center gap-3">
                <button
                    onClick={() => setMobileOpen(true)}
                    className="md:hidden text-gray-600"
                >
                    <Icon icon="solar:hamburger-menu-linear" className="text-2xl" />
                </button>

                <button
                    onClick={() => setSidebarKecil((prev) => !prev)}
                    className="hidden md:block text-gray-600 hover:text-blue-700"
                >
                    <Icon icon="solar:hamburger-menu-linear" className="text-2xl" />
                </button>

                <div>
                    <a href="/" className="text-lg sm:text-xl font-bold text-gray-800">
                        Dashboard
                    </a>

                    <p className="text-xs sm:text-sm text-gray-500">
                        Selamat Datang di Money Management
                    </p>
                </div>
            </div>

            {/* Profil */}
            <div className="relative" ref={profilRef}>
                <button
                    onClick={() => setProfilTampil(!profilTampil)}
                    className="flex items-center gap-2 sm:gap-3 text-left"
                >
                    {isAdmin ? (
                        <div className="flex items-center gap-2 sm:gap-3 text-left">
                            <img
                                src="/ari.png"
                                alt="Myfoto"
                                className="w-9 h-9 md:w-12 md:h-12 object-cover rounded-full bg-blue-100"
                            />

                            <div className="hidden sm:block">
                                <p className="text-sm font-semibold text-gray-800">
                                    Ahmad Busairi
                                </p>

                                <p className="text-xs text-gray-500">
                                    {isAdmin ? "Admin" : "Pengguna"}
                                </p>
                            </div>
                        </div>
                    ) : (
                        <div className="flex items-center gap-2 sm:gap-3 text-left">
                            <Icon
                                icon="andrsrxn:user"
                                className="w-9 h-9 md:w-10 md:h-10 bg-gray-300 object-cover rounded-full bg-blue-100"
                            />

                            <div className="hidden sm:block">
                                <p className="text-sm font-semibold text-gray-800">
                                    Pengunjung
                                </p>
                            </div>
                        </div>
                    )}
                </button>

                {profilTampil && (
                    <div className="absolute right-0 top-full mt-3 w-64 bg-white rounded-xl border border-gray-100 shadow-lg p-4 z-50">

                        {isAdmin ? (
                            <div className="flex items-center gap-3 mb-4">
                                <img
                                    src="/ari.png"
                                    alt="Myfoto"
                                    className="w-9 h-9 md:w-12 md:h-12 object-cover rounded-full"
                                />

                                <div>
                                    <h3 className="font-bold text-gray-800">
                                        Ahmad Busairi
                                    </h3>

                                    <p className="text-xs text-gray-500">
                                        {isAdmin ? "Admin" : "Pengguna"}
                                    </p>
                                </div>
                            </div>
                        ) : (
                            <div className="flex items-center gap-3 mb-4">
                                <div>
                                    <h3 className="font-bold text-gray-800 text-center">
                                        Hai Pengunjung
                                    </h3>
                                    <p className="text-sm text-gray-600 text-justify">
                                        Aplikasi ini milik Ahmad Busairi, jadi hanya
                                        Ahmad Busairi yang bisa mengakses secara 
                                        keseluruhan
                                    </p>
                                </div>
                            </div>
                        )}

                        <hr className="mb-3" />

                        {isAdmin ? (
                            <button
                                onClick={handleLogout}
                                className="w-full py-2 rounded-lg bg-red-100 text-red-600 text-sm font-semibold hover:bg-red-200 flex items-center justify-center gap-2"
                            >
                                <Icon icon="solar:logout-2-bold" />
                                Logout
                            </button>
                        ) : (
                            <button
                                onClick={() => navigate("/login")}
                                className="w-full py-2 rounded-lg bg-blue-100 text-blue-700 text-sm font-semibold hover:bg-blue-200 flex items-center justify-center gap-2"
                            >
                                <Icon icon="solar:login-2-bold" />
                                Login Admin
                            </button>
                        )}

                    </div>
                )}
            </div>
        </header>
    );
}

export default Navbar;
