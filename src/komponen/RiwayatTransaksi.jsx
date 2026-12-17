import { Icon } from "@iconify/react"
import { useState, useEffect } from "react";
import ModalDetail from "./ModalDetail";

function RiwayatTransaksi({ dataUang, loadingGet, errorGet }) {
    const [sorting, setSorting] = useState("Terbaru");
    const [halamanAktif, setHalamanAktif] = useState(1);
    const dataPerHalaman = 10;

    const [detailData, setDetaildata] = useState(null);

    // FORMAT NOMINAL RUPIAH
    const formatRupiah = (nominal) => {
        return `Rp ${Number(nominal).toLocaleString("id-ID")}`;
    }

    // FORMAT TANGGAL
    const formatTanggal = (tanggal) => {
        return new Date(tanggal).toLocaleDateString("id-ID", {
            day: "2-digit",
            month: "long",
            year: "numeric"
        });
    }
    // SORTING
    const hasil = dataUang.sort((a, b) => {
        if (sorting === "Terbaru") {
            return new Date(b.dibuatPada) - new Date(a.dibuatPada);
        }

        return new Date(a.dibuatPada) - new Date(b.dibuatPada);
    });

    // PAGINATION
    const totalHalaman = Math.ceil(hasil.length / dataPerHalaman);

    const dataHalaman = hasil.slice(
        (halamanAktif - 1) * dataPerHalaman,
        halamanAktif * dataPerHalaman
    );

    useEffect(() => {
        if (halamanAktif > totalHalaman && totalHalaman > 0) {
            setHalamanAktif(totalHalaman);
        }

        if (totalHalaman === 0) {
            setHalamanAktif(1);
        }
    }, [halamanAktif, totalHalaman]);

    const lihatDetail = (item) => {
        setDetaildata(item);
    }

    return (
        <div className="space-y-6">

            {/* HEADER */}
            <div>
                <h1 className="text-3xl font-bold text-gray-900">
                    Riwayat Transaksi
                </h1>
                <p className="text-gray-500 mt-1">
                    Daftar seluruh riwayat pemasukan dan pengeluaran uang.
                </p>
            </div>

            {/* CARD JUMLAH TRANSAKSI */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
                <div className="flex items-center justify-between gap-4">

                    <div className="flex items-center gap-5">
                        <div className="bg-blue-100 text-blue-600 rounded-xl">
                            <Icon icon="solar:history-bold" className="text-2xl" />
                        </div>

                        <div>
                            <p className="text-gray-500 text-sm">
                                Total Transaksi
                            </p>

                            <h2 className="text-2xl font-bold text-gray-900">
                                {dataUang.length}
                            </h2>
                        </div>
                    </div>

                    {/* Sorting */}
                    <select
                        value={sorting}
                        onChange={(e) => setSorting(e.target.value)}
                        className="border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-blue-500"
                    >
                        <option value="Terbaru">Terbaru</option>
                        <option value="Terlama">Terlama</option>
                    </select>
                </div>
            </div>

            {/* TABEL RIWAYAT */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-5 border-b">
                    <h2 className="font-semibold text-lg text-gray-800">
                        Semua Riwayat Transaksi
                    </h2>
                    <p className="text-sm text-gray-500 mt-1">
                        Transaksi diurutkan berdasarkan tanggal terbaru
                    </p>
                </div>

                {loadingGet ? (
                    <div className="p-10 text-center text-gray-500">
                        Memuat riwayat transaksi
                    </div>
                ) : errorGet ? (
                    <div className="p-10 text-center text-gray-500">
                        {errorGet}
                    </div>
                ) : dataHalaman.length === 0 ? (
                    <div className="p-10 text-center">
                        <Icon
                            icon="solar:document-text-linear"
                            className="text-5xl text-gray-300 mx-auto mb-3"
                        />
                        <p className="text-gray-500">
                            Belum ada riwayat transaksi
                        </p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">

                        <table className="w-full text-sm text-left">

                            <thead className="bg-gray-50 text-gray-500">
                                <tr>
                                    <th className="px-5 py-4">No</th>
                                    <th className="px-5 py-4">Nama Transaksi</th>
                                    <th className="px-5 py-4">Jenis</th>
                                    <th className="px-5 py-4">Nominal</th>
                                    <th className="px-5 py-4">Tanggal</th>
                                    <th className="px-5 py-4">Keterangan</th>
                                    <th className="px-5 py-4">Aksi</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">

                                {hasil.map((item, index) => (
                                    <tr
                                        key={item.id}
                                        className="hover:bg-blue-50 transition"
                                    >
                                        <td className="px-5 py-4 text-gray-500">
                                            {index + 1}
                                        </td>
                                        <td className="px-5 py-4 font-medium text-gray-800">
                                            {item.nama}
                                        </td>
                                        <td className="px-5 py-4">
                                            <span
                                                className={`px-3 py-1 rounded-full text-xs font-medium ${item.jenis === "pemasukan"
                                                    ? "bg-green-100 text-green-700"
                                                    : "bg-red-100 text-red-700"
                                                    }`}
                                            >
                                                {item.jenis}
                                            </span>
                                        </td>
                                        <td className={`px-5 py-4 font-semibold ${item.jenis === "pemasukan"
                                            ? "text-green-600"
                                            : "text-red-600"
                                            }`}
                                        >
                                            {item.jenis === "pemasukan" ? "+" : "-"}
                                            {formatRupiah(item.nominal)}
                                        </td>
                                        <td className="px-5 py-4 text-gray-600 whitespace-nowrap">
                                            {formatTanggal(item.dibuatPada)}
                                        </td>
                                        <td className="px-5 py-4 text-gray-500">
                                            {item.keterangan || "-"}
                                        </td>
                                        <td className="px-5 py-4">
                                            <button
                                                onClick={() => lihatDetail(item)}
                                                className="text-blue-600 hover:text-blue-800"
                                                title="Lihat Detail"
                                            >
                                                <Icon icon="akar-icons:eye" className="text-xl" />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {/* PAGINATION */}
            <div className="p-5 border-t border-gray-100 flex flex-col md:flex-row items-center justify-between gap-4">

                <p className="text-sm text-gray-500">
                    Halaman {totalHalaman === 0 ? 0 : halamanAktif} dari {totalHalaman}
                </p>

                <div className="flex gap-3">
                    <button
                        disabled={halamanAktif === 1}
                        onClick={() => setHalamanAktif(halamanAktif - 1)}
                        className="p-2 rounded-full disabled:opacity-40 disabled:bg-gray-300 disabled:text-gray-800 disabled:cursor-not-allowed hover:bg-blue-500 hover:text-white"
                    >
                        <Icon icon="akar-icons:arrow-left-thick" className="size-5" />
                    </button>

                    <button
                        disabled={halamanAktif >= totalHalaman || totalHalaman === 0}
                        onClick={() => setHalaman(halamanAktif + 1)}
                        className="p-2 rounded-full disabled:opacity-40 disabled:bg-gray-300 disabled:text-gray-800 disabled:cursor-not-allowed hover:bg-blue-500 hover:text-white"
                    >
                        <Icon icon="akar-icons:arrow-right-thick" className="size-5" />
                    </button>
                </div>
            </div>

            {/* Pop up detail */}
            {detailData && (
                <ModalDetail
                    data={detailData}
                    onClose={() => setDetaildata(null)}
                />
            )}
        </div>
    )
}

export default RiwayatTransaksi