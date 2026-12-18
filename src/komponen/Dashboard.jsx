import { Icon } from "@iconify/react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Dashboard({ dataUang = [] }) {
    const navigate = useNavigate();


    // STATISTIK BERDASARKAN SETIAP TRANSAKSI
    const [transaksiHover, setTransaksiHover] = useState(null);

    const tahunSekarang = new Date().getFullYear();

    const transaksiStatistik = dataUang
        .filter((item) => {
            if (!item.dibuatPada) return false;

            return new Date(item.dibuatPada).getFullYear() === tahunSekarang;
        })
        .sort((a, b) =>
            new Date(a.dibuatPada) - new Date(b.dibuatPada)
        );

    // MENGHITUNG NILAI MAKSIMAL
    const nilaiMaksimal = Math.max(
        ...transaksiStatistik.map((item) => Number(item.nominal)),
        0
    );

    const batasGrafik = nilaiMaksimal > 0
        ? Math.ceil(nilaiMaksimal / 4) * 4
        : 4;

    // UKURAN GRAFIK
    const lebarGrafik = 1330;

    // MENENTUKAN POSISI TITIK
    const posisiX = (index) => {
    return 80 + index * 60;
};

    const posisiY = (nominal) => {
        return 250 - (
            Number(nominal) / batasGrafik
        ) * 210;
    };

    // MEMBUAT GARIS PEMASUKAN DAN PENGELUARAN
    const buatTitik = (jenis) => {
        return transaksiStatistik
            .map((item, index) => {
                if (item.jenis !== jenis) return null;

                return {
                    x: posisiX(index),
                    y: posisiY(item.nominal),
                    item
                };
            })
            .filter(Boolean);
    };

    const titikPemasukan = buatTitik("pemasukan");
    const titikPengeluaran = buatTitik("pengeluaran");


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


            {/* STATISTIK KEUANGAN */}
            <section className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">

                <div className="mb-6">
                    <h2 className="text-xl font-bold text-gray-800">
                        Statistik Keuangan
                    </h2>

                    <p className="text-sm text-gray-500 mt-1">
                        Statistik setiap transaksi tahun {tahunSekarang}
                    </p>
                </div>

                {/* KETERANGAN GARIS */}
                <div className="flex gap-6 mb-5 text-sm">
                    <span className="flex items-center gap-2 text-gray-600">
                        <span className="w-3 h-3 rounded-full bg-green-500"></span>
                        Pemasukan
                    </span>

                    <span className="flex items-center gap-2 text-gray-600">
                        <span className="w-3 h-3 rounded-full bg-red-500"></span>
                        Pengeluaran
                    </span>
                </div>

                {/* GRAFIK */}
                <div className="w-full overflow-x-auto">
                    <div className="relative" style={{ width: lebarGrafik, height: 320 }}>
                        {transaksiStatistik.length === 0 ? (
                            <div className="py-16 text-center text-gray-500">
                                Belum ada transaksi tahun ini.
                            </div>
                        ) : (
                            <svg
                                viewBox={`0 0 ${lebarGrafik} 320`}
                                width={lebarGrafik}
                                height="320"
                                className="max-w-none"
                            >

                                {/* GARIS GRID */}
                                {[0, 1, 2, 3, 4].map((angka) => {
                                    const y = 250 - (angka / 4) * 210;
                                    const nilai = (batasGrafik / 4) * angka;

                                    return (
                                        <g key={angka}>
                                            <line
                                                x1="60"
                                                y1={y}
                                                x2={lebarGrafik - 20}
                                                y2={y}
                                                stroke="#e5e7eb"
                                                strokeDasharray="4 4"
                                            />

                                            <text
                                                x="50"
                                                y={y + 4}
                                                textAnchor="end"
                                                fontSize="12"
                                                fill="#6b7280"
                                            >
                                                {Intl.NumberFormat("id-ID", {
                                                    notation: "compact"
                                                }).format(nilai)}
                                            </text>
                                        </g>
                                    );
                                })}

                                {/* GARIS PEMASUKAN */}
                                {titikPemasukan.length > 1 && (
                                    <polyline
                                        points={titikPemasukan
                                            .map((item) => `${item.x},${item.y}`)
                                            .join(" ")}
                                        fill="none"
                                        stroke="#22c55e"
                                        strokeWidth="3"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                )}

                                {/* GARIS PENGELUARAN */}
                                {titikPengeluaran.length > 1 && (
                                    <polyline
                                        points={titikPengeluaran
                                            .map((item) => `${item.x},${item.y}`)
                                            .join(" ")}
                                        fill="none"
                                        stroke="#ef4444"
                                        strokeWidth="3"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                )}

                                {/* TITIK PEMASUKAN */}
                                {titikPemasukan.map((titik, index) => (
                                    <circle
                                        key={`masuk-${titik.item.id}`}
                                        cx={titik.x}
                                        cy={titik.y}
                                        r="5"
                                        fill="#22c55e"
                                        onMouseEnter={() => setTransaksiHover({
                                            data: titik.item,
                                            x: titik.x,
                                            y: titik.y
                                        })}
                                        onMouseLeave={() => setTransaksiHover(null)}
                                        className="cursor-pointer"
                                    >
                                        <title>
                                            {titik.item.nama} | {new Date(titik.item.dibuatPada).toLocaleDateString("id-ID")} | Rp{Number(titik.item.nominal).toLocaleString("id-ID")}
                                        </title>
                                    </circle>
                                ))}

                                {/* TITIK PENGELUARAN */}
                                {titikPengeluaran.map((titik) => (
                                    <circle
                                        key={`keluar-${titik.item.id}`}
                                        cx={titik.x}
                                        cy={titik.y}
                                        r="5"
                                        fill="#ef4444"
                                        onMouseEnter={() => setTransaksiHover({
                                            data: titik.item,
                                            x: titik.x,
                                            y: titik.y
                                        })}
                                        onMouseLeave={() => setTransaksiHover(null)}
                                        className="cursor-pointer"
                                    >
                                        <title>
                                            {titik.item.nama} | {new Date(titik.item.dibuatPada).toLocaleDateString("id-ID")} | Rp{Number(titik.item.nominal).toLocaleString("id-ID")}
                                        </title>
                                    </circle>
                                ))}

                                {/* TANGGAL SETIAP TRANSAKSI */}
                                {transaksiStatistik.map((item, index) => (
                                    <text
                                        key={item.id}
                                        x={posisiX(index)}
                                        y="280"
                                        textAnchor="end"
                                        fontSize="10"
                                        fill="#6b7280"
                                        transform={`rotate(-45 ${posisiX(index)} 280)`}
                                    >
                                        {new Date(item.dibuatPada).toLocaleDateString("id-ID", {
                                            day: "2-digit",
                                            month: "short"
                                        })}
                                    </text>
                                ))}

                            </svg>
                        )}

                        {/* TOOLTIP MELAYANG */}
                        {transaksiHover && (
                            <div
                                className="absolute z-50 pointer-events-none bg-white border border-gray-200 shadow-xl rounded-xl p-4 w-64"
                                style={{
                                    left: transaksiHover.x > lebarGrafik - 280
                                        ? transaksiHover.x - 270
                                        : transaksiHover.x + 12,
                                    top: Math.max(10, transaksiHover.y - 45)
                                }}
                            >
                                <h3 className="font-semibold text-gray-800 text-sm">
                                    {transaksiHover.data.nama}
                                </h3>

                                <p className="text-xs text-gray-500 mt-1">
                                    {new Date(
                                        transaksiHover.data.dibuatPada
                                    ).toLocaleString("id-ID")}
                                </p>

                                <div className="flex items-center justify-between mt-3">
                                    <span className={`text-xs font-medium px-3 py-1 rounded-full ${transaksiHover.data.jenis === "pemasukan"
                                        ? "bg-green-100 text-green-700"
                                        : "bg-red-100 text-red-700"
                                        }`}>
                                        {transaksiHover.data.jenis}
                                    </span>

                                    <span className={`font-bold text-sm ${transaksiHover.data.jenis === "pemasukan"
                                        ? "text-green-600"
                                        : "text-red-600"
                                        }`}>
                                        Rp{Number(
                                            transaksiHover.data.nominal
                                        ).toLocaleString("id-ID")}
                                    </span>
                                </div>
                            </div>
                        )}
                    </div>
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