import { Icon } from "@iconify/react";

function Notif({ notification, onClose }) {
    if (!notification) return null;

    const sukses = notification.type === "success";

    return (
        <div className="fixed top-5 right-5 z-[100]">
            <div className={`flex items-center gap-3 p-4 rounded-xl shadow-lg border bg-white ${sukses ? "border-green-200" : "border-red-200"
                }`}>
                <Icon
                    icon={sukses
                        ? "solar:check-circle-bold"
                        : "solar:danger-circle-bold"
                    }
                    className={`texl-2xl ${sukses ? "text-green-600" : "text-red-600"}`}
                />

                <p className="text-sm text-gray-700">
                    {notification.message}
                </p>

                <button onClick={onClose}>
                    <Icon icon="solar:close-circle-bold" className="text-xl text-gray-400" />
                </button>
            </div>
        </div>
    )
}

export default Notif