import { Icon } from "@iconify/react";
import { useAuth } from "../context/AuthContext";

function ModalDetail({ data, onClose }) {
    const batasWaktu = 30 * 60 * 1000;

    const waktuDibuat = new Date(data.dibuatPada).getTime();
    const masihBisaEdit = Date.now() < waktuDibuat + batasWaktu;

    const { isAdmin } = useAuth();


    return (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">

            <div className="bg-white w-full max-w-md rounded-2xl p-6">

                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-bold text-gray-800">
                        Detail Transaksi
                    </h2>

                    <button onClick={onClose}>
                        <Icon icon="ant-design:close-circle-outlined" className="size-7 text-gray-500 hover:text-red-500" />
                    </button>
                </div>

                <div className="space-y-4">
                    <div>
                        <p className="text-sm text-gray-500">
                            Nama Transaksi
                        </p>
                        <p className="font-semibold text-gray-800">
                            {data.nama}
                        </p>
                    </div>
                    <div>
                        <p className="text-sm text-gray-500">
                            Jenis Transaksi
                        </p>
                        <p className="font-semibold text-gray-800 capitalize">
                            {data.jenis}
                        </p>
                    </div>
                    <div>
                        <p className="text-sm text-gray-500">
                            Nominal
                        </p>
                        <p className="font-semibold text-gray-800">
                            Rp {Number(data.nominal).toLocaleString("id-ID")}
                        </p>
                    </div>
                    <div>
                        <p className="text-sm text-gray-500">
                            Tanggal Transaksi
                        </p>
                        <p className="font-semibold text-gray-800">
                            {data.tanggal}
                        </p>
                    </div>

                    <div>
                        <p className="text-sm text-gray-500">
                            Waktu Ditambahkan
                        </p>
                        <p className="font-semibold text-gray-800">
                            {data.dibuatPada
                                ? new Date(data.dibuatPada).toLocaleString("id-ID", {
                                    dateStyle: "long",
                                    timeStyle: "medium"
                                })
                                : "Waktu tidak tersedia"}
                        </p>
                    </div>

                    <div>
                        <p className="text-sm text-gray-500">
                            Keterangan
                        </p>
                        <p className="font-semibold text-gray-800">
                            {data.keterangan || "-"}
                        </p>
                    </div>
                    {isAdmin && (
                        <div className="border-t pt-4">
                            <p className="text-sm text-gray-500">
                                Status Edit
                            </p>
                            <p className={`font-semibold ${masihBisaEdit
                                ? "text-green-600"
                                : "text-red-600"
                                }`}>
                                {masihBisaEdit
                                    ? "Masih bisa edit"
                                    : "Waktu edit telah habis"
                                }
                            </p>
                        </div>
                    )}

                </div>

                <button
                    onClick={onClose}
                    className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white rounded-lg py-3 font-semibold"
                >
                    Tutup
                </button>
            </div>
        </div>
    )
}

export default ModalDetail