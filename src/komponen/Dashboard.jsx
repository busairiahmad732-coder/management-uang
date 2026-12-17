import { Icon } from "@iconify/react";
import { useNavigate } from "react-router-dom";

function Dashboard() {
    const navigate = useNavigate();

    const fitur = [
        {
            icon: "solar:wallet-money-bold",
            judul: "Pencatatan Keuangan",
            deskripsi: "Catat setiap pemasukan dan pengeluaran dengan mudah.",
            link: ""
        },
        {
            icon: "solar:chart-2-bold",
            judul: "Ringkasan Keuangan",
            deskripsi: "Pantau kondisi keuangan melalui total pemasukan, pengeluaran, dan saldo.",
            link: "/data-uang"
        },
        {
            icon: "solar:clipboard-list-bold",
            judul: "Riwayat Transaksi",
            deskripsi: "Lihat dan kelola seluruh transaksi yang telah dicatat.",
            link: "/riwayat-transaksi"
        }
    ];

    return (
        <div className="space-y-8">

            {/* HERO */}
            <section className="bg-gradient-to-r from-blue-800 to-blue-600 rounded-2xl p-8 md:p-12 text-white">

                <div className="max-w-2xl">

                    <span className="bg-white/20 p-2 md:px-4 rounded-full text-sm">
                        Personal Finance Management
                    </span>

                    <h1 className="text-3xl md:text-4xl font-bold mt-6 leading-tight">
                        Selamat Datang di MoneyApp
                    </h1>

                    <p className="text-blue-50 mt-4 leading-relaxed">
                        Aplikasi pengelolaan keuangan pribadi yang membantu
                        kamu mencatat, memantau, dan mengatur pemasukan
                        serta pengeluaran agar keuangan menjadi lebih
                        terorganisir.
                    </p>

                    <button
                        onClick={() => navigate("/data-uang")}
                        className="mt-7 bg-white text-blue-800 px-6 py-3 rounded-xl font-semibold hover:bg-blue-50 transition flex items-center gap-2"
                    >
                        Mulai Kelola Keuangan
                        <Icon icon="solar:arrow-right-linear" className="text-xl" />
                    </button>

                </div>
            </section>

            {/* TENTANG APLIKASI */}
            <section>
                <div className="mb-5">
                    <h2 className="text-2xl font-bold text-gray-800">
                        Tentang MoneyApp
                    </h2>

                    <p className="text-gray-500 text-sm mt-2">
                        Mengenal aplikasi pengelolaan keuangan pribadi.
                    </p>
                </div>

                <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">

                    <p className="text-gray-600 leading-relaxed">
                        MoneyApp merupakan aplikasi berbasis web yang
                        dirancang untuk mempermudah pengelolaan keuangan
                        pribadi. Melalui aplikasi ini, pengguna dapat
                        mencatat transaksi pemasukan dan pengeluaran,
                        memperbarui data, serta menghapus transaksi
                        yang sudah tidak diperlukan.
                    </p>

                    <p className="text-gray-600 leading-relaxed mt-4">
                        Dengan pencatatan yang teratur, pengguna dapat
                        mengetahui kondisi keuangan dan lebih mudah
                        mengontrol penggunaan uang sehari-hari.
                    </p>

                </div>
            </section>

            {/* FITUR APLIKASI */}
            <section>
                <div className="mb-5">
                    <h2 className="text-2xl font-bold text-gray-800">
                        Fitur Utama
                    </h2>

                    <p className="text-gray-500 text-sm mt-2">
                        Beberapa fitur yang tersedia di MoneyApp.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

                    {fitur.map((item) => (
                        <a
                            href={item.link}
                            key={item.judul}
                            className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition"
                        >

                            <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
                                <Icon
                                    icon={item.icon}
                                    className="text-2xl text-blue-600"
                                />
                            </div>

                            <h3 className="font-bold text-gray-800 mt-5">
                                {item.judul}
                            </h3>

                            <p className="text-sm text-gray-500 leading-relaxed mt-2">
                                {item.deskripsi}
                            </p>

                        </a>
                    ))}

                </div>
            </section>

            {/* PENUTUP */}
            <section className="bg-blue-50 border border-blue-100 rounded-2xl p-6 text-center">

                <Icon
                    icon="solar:lightbulb-bold"
                    className="text-4xl text-blue-600 mx-auto"
                />

                <h2 className="text-xl font-bold text-gray-800 mt-3">
                    Mulai Kelola Keuangan dengan Lebih Baik
                </h2>

                <p className="text-gray-600 text-sm mt-2">
                    Catat setiap transaksi dan jadikan pengelolaan
                    keuangan lebih teratur.
                </p>

                <button
                    onClick={() => navigate("/data-uang")}
                    className="mt-5 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-medium transition"
                >
                    Buka Data Uang
                </button>

            </section>

        </div>
    );
}

export default Dashboard;