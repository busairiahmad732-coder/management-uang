import { Icon } from "@iconify/react"
import { useEffect, useState } from "react"

import FormPengisian from "./komponen/FormPengisian";
import Notif from "./komponen/Notif";

import {
    getUsers,
    createUser,
    updateUsers,
} from "./services/UangService";
import ModalDetail from "./komponen/ModalDetail";
import { useAuth } from "./context/AuthContext";


function DataUang({ dataUang, setDataUang, loadingGet, errorGet }) {

    const { isAdmin } = useAuth();

    const [loading, setLoading] = useState({
        post: false,
        update: false,
    });

    const [modalTampil, setModalTampil] = useState(false);
    const [editData, setEditData] = useState(null);
    const [detailData, setDetaildata] = useState(null);

    const [search, setSearch] = useState("");
    const [jenis, setJenis] = useState("Semua jenis");
    const [sorting, setSorting] = useState("Terbaru");
    const [halaman, setHalaman] = useState(1);
    const perHalaman = 5;

    const [notifikasi, setNotifikasi] = useState(null);
    const [waktuSekarang, setWaktuSekarang] = useState(Date.now());

    // MWNGUBAH TANGGAL MENJADI FORMAT LOKAL
    const formatTanggalLokal = (tanggal) => {
        const date = new Date(tanggal);

        if (isNaN(date.getTime())) return "";

        const tahun = date.getFullYear();
        const bulan = String(date.getMonth() + 1).padStart(2, "0");
        const hari = String(date.getDate()).padStart(2, "0");

        return `${tahun}-${bulan}-${hari}`;
    };

    // MENGAMBIL TRANSAKSI HARI INI
    const hariIni = formatTanggalLokal(waktuSekarang);

    const transaksiHariIni = (dataUang || []).filter((item) => {
        return formatTanggalLokal(item.dibuatPada) === hariIni;
    });

    // SEARCHING DAN FILTERING
    let hasil = transaksiHariIni.filter((item) => {
        const cocokSearch =
            item.nama.toLowerCase().includes(search.toLowerCase());

        const cocokFilter =
            jenis === "Semua jenis" || item.jenis === jenis;

        return cocokSearch && cocokFilter;
    });

    // SORTING
    hasil.sort((a, b) => {
        if (sorting === "Terbaru") {
            return new Date(b.dibuatPada) - new Date(a.dibuatPada);
        }

        if (sorting === "Terlama") {
            return new Date(a.dibuatPada) - new Date(b.dibuatPada);
        }

        if (sorting === "Nominal tertinggi") {
            return Number(b.nominal) - Number(a.nominal);
        }

        return Number(a.nominal) - Number(b.nominal);
    });

    // PAGINATION
    const totalHalaman = Math.ceil(hasil.length / perHalaman);

    const dataHalaman = hasil.slice(
        (halaman - 1) * perHalaman,
        halaman * perHalaman
    );

    useEffect(() => {
        if (halaman > totalHalaman && totalHalaman > 0) {
            setHalaman(totalHalaman);
        }

        if (totalHalaman === 0) {
            setHalaman(1);
        }
    }, [halaman, totalHalaman]);


    // RINGKASAN KEUANGAN
    const pemasukan = (dataUang || []).reduce((total, item) => {
        return item.jenis === "pemasukan"
            ? total + Number(item.nominal)
            : total;
    }, 0);
    const pengeluaran = (dataUang || []).reduce((total, item) => {
        return item.jenis === "pengeluaran"
            ? total + Number(item.nominal)
            : total;
    }, 0);

    const saldo = pemasukan - pengeluaran;

    // TRANSAKSI TERBARU
    const transaksiTerbaru = [...(dataUang || [])].sort(
        (a, b) => new Date(b.dibuatPada) - new Date(a.dibuatPada)
    );

    const pemasukanTerbaru = transaksiTerbaru.find(
        (item) => item.jenis === "pemasukan"
    );

    const pengeluaranTerbaru = transaksiTerbaru.find(
        (item) => item.jenis === "pengeluaran"
    );

    // MEMBUKA MODAL TAMBAH
    const tambahTransaksi = () => {
        setEditData(null);
        setModalTampil(true);
    };

    // MEMBUKA MODAL EDIT
    const editTransaksi = (item) => {
        setEditData(item);
        setModalTampil(true);
    };
    // WAKTU EDIT
    const batasWaktuEdit = 30 * 60 * 1000;

    const bolehEdit = (item) => {
        if (!item.dibuatPada) return false;

        const waktuDibuat = new Date(item.dibuatPada).getTime();

        return waktuSekarang < waktuDibuat + batasWaktuEdit;
    }

    useEffect(() => {
        const timer = setInterval(() => {
            setWaktuSekarang(Date.now());
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    const lihatDetail = (item) => {
        setDetaildata(item);
    }

    // MENYIMPAN TRANSAKSI
    const simpanTransaksi = async (data) => {
        const sedangEdit = Boolean(editData);

        setLoading((prev) => ({
            ...prev,
            [sedangEdit ? "update" : "post"]: true
        }));

        try {
            const dataSimpan = {
                ...data,
                dibuatPada: sedangEdit
                    ? editData.dibuatPada
                    : new Date().toISOString()
            };

            if (sedangEdit) {
                await updateUsers(editData.id, dataSimpan);
            } else {
                await createUser(dataSimpan);
            }

            const response = await getUsers();
            setDataUang(response.data);

            setNotifikasi({
                type: "success",
                message: sedangEdit
                    ? "Transaksi berhasil diperbarui"
                    : "Transaksi berhasil ditambahkan"
            });

            setModalTampil(false);
            setEditData(null);
        } catch {
            setNotifikasi({
                type: "error",
                message: "Gagal menyimpan transaksi"
            });
        } finally {
            setLoading((prev) => ({
                ...prev,
                [sedangEdit ? "update" : "post"]: false
            }));
        }
    };
    // NOTIFIKASI
    useEffect(() => {
        if (!notifikasi) return;

        const timer = setTimeout(() => {
            setNotifikasi(null);
        }, 3000);

        return () => clearTimeout(timer);
    }, [notifikasi]);

    return (
        <section className="bg-blue-50 min-h-screen space-y-6">
            <Notif
                notification={notifikasi}
                onClose={() => setNotifikasi(null)}
            />

            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">
                        Data Uang
                    </h1>
                    <p className="text-gray-600 text-sm mt-1">
                        Management Data keuangan Ahmad Busairi
                    </p>

                </div>
                {isAdmin && (
                    <button
                        onClick={tambahTransaksi}
                        className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl text-sm font-medium"
                    >
                        <Icon icon="solar:add-circle-bold" className="text-xl" />
                        Tambah Transaksi
                    </button>
                )}
            </div>

            {/* RINGKASAN */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                {[
                    {
                        nama: "Total Saldo",
                        jumlah: saldo,
                        icon: "solar:wallet-money-bold",
                        warna: "bg-blue-100 text-blue-600"
                    },
                    {
                        nama: "Pemasukan Terbaru",
                        jumlah: pemasukanTerbaru
                            ? Number(pemasukanTerbaru.nominal)
                            : 0,
                        icon: "andrsrxn:money-in",
                        warna: "bg-green-100 text-green-600"
                    },
                    {
                        nama: "Pengeluaran Terbaru",
                        jumlah: pengeluaranTerbaru
                            ? Number(pengeluaranTerbaru.nominal)
                            : 0,
                        icon: "andrsrxn:money-out",
                        warna: "bg-red-100 text-red-600"
                    }
                ].map((item) => (
                    <div
                        key={item.nama}
                        className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm"
                    >
                        <div className="flex justify-between items-center">
                            <div>
                                <p className="text-sm text-gray-500">
                                    {item.nama}
                                </p>

                                <h2 className="text-2xl font-bold text-gray-800 mt-2">
                                    Rp{item.jumlah.toLocaleString("id-ID")}
                                </h2>
                            </div>

                            <div className={`p-3 rounded-xl ${item.warna}`}>
                                <Icon icon={item.icon} className="text-2xl" />
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* FILTER */}
            <div className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm">
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">

                    {/* SEARCH */}
                    <div className="relative">
                        <Icon
                            icon="solar:magnifer-linear"
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xl"
                        />

                        <input
                            type="text"
                            placeholder="Cari nama transaksi..."
                            value={search}
                            onChange={(e) => {
                                setSearch(e.target.value);
                                setHalaman(1);
                            }}
                            className="w-full border border-gray-200 rounded-lg pl-10 pr-4 py-3 text-sm outline-none focus:border-blue-500"
                        />
                    </div>

                    {/* FILTER JENIS */}
                    <select
                        value={jenis}
                        onChange={(e) => {
                            setJenis(e.target.value);
                            setHalaman(1);
                        }}
                        className="border border-gray-200 rounded-lg px-4 py-3 text-sm outline-none focus:border-blue-500"
                    >
                        <option value="Semua jenis">Semua Transaksi</option>
                        <option value="pemasukan">Pemasukan</option>
                        <option value="pengeluaran">Pengeluaran</option>
                    </select>

                    {/* SORTING */}
                    <select
                        value={sorting}
                        onChange={(e) => {
                            setSorting(e.target.value);
                            setHalaman(1);
                        }}
                        className="border border-gray-200 rounded-lg px-4 py-3 text-sm outline-none focus:border-blue-500"
                    >
                        <option value="Terbaru">Terbaru</option>
                        <option value="Terlama">Terlama</option>
                        <option value="Nominal Tertinggi">Nominal Tertinggi</option>
                        <option value="Nominal Terendah">Nominal Terendah</option>
                    </select>
                </div>
            </div>

            {/* TABEL */}
            <div className="bg-white border border-gray-100 rounded-xl shadow-sm overflow-hidden">

                <div className="p-5 border-b border-gray-100">
                    <h2 className="font-semibold text-gray-800">
                        Riwayat Transaksi
                    </h2>

                    <p className="text-xs text-gray-500 mt-1">
                        Menampilkan {hasil.length} data transaksi
                    </p>
                </div>

                <div className="w-full overflow-x-auto">
                    <table className="w-full min-w-[750px] text-sm text-left">

                        <thead className="bg-gray-100 text-gray-500">
                            <tr>
                                <th className="px-5 py-4">No</th>
                                <th className="px-5 py-4">Nama Transaksi</th>
                                <th className="px-5 py-4">Jenis</th>
                                <th className="px-5 py-4">Nominal</th>
                                <th className="px-5 py-4">Tanggal</th>
                                <th className="px-5 py-4">Keterangan</th>
                                <th className="px-5 py-4 text-center">Aksi</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-gray-100">

                            {loadingGet ? (
                                <tr>
                                    <td colSpan="7" className="text-center px-10 py-5 text-blue-500">
                                        Memuat data transaksi...
                                    </td>
                                </tr>

                            ) : errorGet ? (
                                <tr>
                                    <td colSpan="7" className="text-center px-10 py-5 text-red-500">
                                        {errorGet}
                                    </td>
                                </tr>

                            ) : dataHalaman.length === 0 ? (
                                <tr>
                                    <td colSpan="7" className="text-center px-10 py-5 text-gray-500">
                                        Data transaksi tidak ditemukan
                                    </td>
                                </tr>

                            ) : dataHalaman.map((item, index) => (
                                <tr
                                    key={`${item.id}-${index}`}
                                    className="hover:bg-blue-50/50"
                                >
                                    <td className="px-5 py-4 text-gray-500">
                                        {(halaman - 1) * perHalaman + index + 1}
                                    </td>

                                    <td className="px-5 py-4 font-medium text-gray-800">
                                        {item.nama}
                                    </td>

                                    <td className="px-5 py-4">
                                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${item.jenis === "pemasukan"
                                            ? "bg-green-100 text-green-700"
                                            : "bg-red-100 text-red-700"
                                            }`}>
                                            {item.jenis}
                                        </span>
                                    </td>

                                    <td className={`px-5 py-4 font-semibold ${item.jenis === "pemasukan"
                                        ? "text-green-600"
                                        : "text-red-600"
                                        }`}>
                                        {item.jenis === "pemasukan" ? "+" : "-"}
                                        {" "}Rp {Number(item.nominal).toLocaleString("id-ID")}
                                    </td>

                                    <td className="px-5 py-4 text-gray-600 whitespace-nowrap">
                                        {item.tanggal}
                                    </td>

                                    <td className="px-5 py-4 text-gray-600">
                                        {item.keterangan}
                                    </td>

                                    <td className="px-5 py-4">
                                        <div className="flex justify-center gap-3">

                                            {isAdmin && bolehEdit(item) && (
                                                <button
                                                    onClick={() => editTransaksi(item)}
                                                    className="text-yellow-600 hover:text-yellow-800"
                                                    title="Edit"
                                                >
                                                    <Icon icon="solar:pen-bold" className="text-xl" />
                                                </button>
                                            )}

                                            <button
                                                onClick={() => lihatDetail(item)}
                                                className="text-blue-600 hover:text-blue-800"
                                                title="Lihat Detail"
                                            >
                                                <Icon icon="akar-icons:eye" className="text-xl" />
                                            </button>

                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* PAGINATION */}
            <div className="p-5 border-t border-gray-100 flex flex-col md:flex-row items-center justify-between gap-4">

                <p className="text-sm text-gray-500">
                    Halaman {totalHalaman === 0 ? 0 : halaman} dari {totalHalaman}
                </p>

                <div className="flex gap-3">
                    <button
                        disabled={halaman === 1}
                        onClick={() => setHalaman(halaman - 1)}
                        className="p-2 rounded-full disabled:opacity-40 disabled:bg-gray-300 disabled:text-gray-800 disabled:cursor-not-allowed hover:bg-blue-500 hover:text-white"
                    >
                        <Icon icon="akar-icons:arrow-left-thick" className="size-5" />
                    </button>

                    <button
                        disabled={halaman >= totalHalaman || totalHalaman === 0}
                        onClick={() => setHalaman(halaman + 1)}
                        className="p-2 rounded-full disabled:opacity-40 disabled:bg-gray-300 disabled:text-gray-800 disabled:cursor-not-allowed hover:bg-blue-500 hover:text-white"
                    >
                        <Icon icon="akar-icons:arrow-right-thick" className="size-5" />
                    </button>
                </div>
            </div>

            {/* MODAL TAMBAH DAN EDIT */}
            {modalTampil && (
                <FormPengisian
                    onSubmit={simpanTransaksi}
                    onClose={() => setModalTampil(false)}
                    editData={editData}
                    loading={editData ? loading.update : loading.post}
                />
            )}

            {detailData && (
                <ModalDetail
                    data={detailData}
                    onClose={() => setDetaildata(null)}
                />
            )}
        </section>
    )
}

export default DataUang