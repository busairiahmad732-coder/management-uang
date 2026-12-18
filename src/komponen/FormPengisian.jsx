import { useEffect, useState } from "react";
import { Icon } from "@iconify/react";

function FormPengisian({ onSubmit, onClose, editData, loading }) {
    const [form, setForm] = useState({
        nama: "",
        jenis: "Semua jenis",
        nominal: "",
        keterangan: ""
    });

    useEffect(() => {
        if (editData) {
            setForm({
                nama: editData.nama,
                jenis: editData.jenis,
                nominal: editData.nominal,
                keterangan: editData.keterangan || ""
            });
        } else {
            setForm({
                nama: "",
                jenis: "Semua jenis",
                nominal: "",
                keterangan: ""
            });
        }
    }, [editData]);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handlesubmit = (e) => {
        e.preventDefault();

        if (!form.nama.trim() || Number(form.nominal) <= 0) {
            return;
        }

        const data = {
            ...form,
            nama: form.nama.trim(),
            nominal: Number(form.nominal),
            keterangan: form.keterangan.trim(),
            tanggal: editData
                ? editData.tanggal
                : new Date().toISOString().split("T")[0]
        };

        onSubmit(data);
    };

    return (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
            <form
                onSubmit={handlesubmit}
                className="bg-blue-50 w-full max-w-md rounded-2xl p-6 space-y-4"
            >
                <div className="flex justify-between items-center">
                    <h2 className="text-xl font-bold text-gray-800">
                        {editData ? "Edit Transaksi" : "Tambah Transaksi"}
                    </h2>

                    <button
                        type="button"
                        onClick={onClose}
                    >
                        <Icon icon="ant-design:close-circle-outlined" className="size-7 text-gray-500 hover:text-red-500" />
                    </button>
                </div>

                <div>
                    <label className="block text-sm font-medium mb-2">
                        Nama Transaksi :
                    </label>
                    <input
                        type="text"
                        name="nama"
                        value={form.nama}
                        onChange={handleChange}
                        placeholder="Contoh: Makan Siang"
                        className="w-full border border-blue-200 rounded-lg px-4 py-3 outline-none focus:border-blue-500"
                        required
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium mb-2">
                        Jenis Transaksi :
                    </label>
                    <select
                        name="jenis"
                        value={form.jenis}
                        onChange={handleChange}
                        className="w-full border border-blue-200 rounded-lg px-4 py-3 outline-none focus:border-blue-500"
                    >
                        <option value="Semua jenis">Pilih jenis transaksi</option>
                        <option value="pemasukan">Pemasukan</option>
                        <option value="pengeluaran">Pengeluaran</option>
                    </select>
                </div>
                <div>
                    <label className="block text-sm font-medium mb-2">
                        Nominal
                    </label>
                    <input
                        type="number"
                        name="nominal"
                        value={form.nominal}
                        onChange={handleChange}
                        placeholder="Contoh: 50000"
                        min="1"
                        className="w-full border border-blue-200 rounded-lg px-4 py-3 outline-none focus:border-blue-500"
                        required
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium mb-2">
                        Keterangan
                    </label>
                    <textarea
                        name="keterangan"
                        value={form.keterangan}
                        onChange={handleChange}
                        placeholder="Tambahkan keterangan..."
                        rows="3"
                        className="w-full border border-blue-200 rounded-lg px-4 py-3 outline-none focus:border-blue-500 resize-none"
                    />
                </div>
                <div className="flex gap-4 pt-2">
                    <button
                        type="button"
                        onClick={onClose}
                        className="w-full border rounded-lg py-3 text-gray-600 hover:bg-gray-300"
                    >
                        Batal
                    </button>
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-blue-500 hover:bg-blue-700 text-white rounded-lg py-3 disabled:opacity-50 disabled:bg-gray-500 disabled:cursor-not-allowed"
                    >
                        {loading
                            ? "Menyimpan..."
                            : editData
                                ? "Simpan Perubahan"
                                : "Tambah Transaksi"
                        }
                    </button>
                </div>
            </form>
        </div>
    )
}

export default FormPengisian