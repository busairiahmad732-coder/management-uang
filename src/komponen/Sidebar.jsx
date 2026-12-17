import { Icon } from "@iconify/react";
import { NavLink } from "react-router-dom";

function Sidebar({ mobileOpen, setMobileOpen, sidebarKecil }) {

    const menu = [
        {
            nama: "Dashboard",
            link: "/",
            icon: "solar:widget-2-bold"
        },
        {
            nama: "Data Uang",
            link: "/data-uang",
            icon: "solar:wallet-money-bold"
        },
        {
            nama: "Riwayat Transaksi",
            link: "/riwayat-transaksi",
            icon: "fa-solid:history"
        }
    ];

    return (
        <>
            {/* Overlay Mobile */}
            {mobileOpen && (
                <div
                    onClick={() => setMobileOpen(false)}
                    className="fixed inset-0 bg-black/50 z-40 md:hidden"
                />
            )}

            <aside
                className={`
                    group fixed top-0 left-0 z-50
                    h-screen w-64
                    ${sidebarKecil
                        ? "md:w-20 md:hover:w-64"
                        : "md:w-64"
                    }
                    bg-blue-950 text-white
                    transition-all duration-300 overflow-hidden
                    ${mobileOpen
                        ? "translate-x-0"
                        : "-translate-x-full md:translate-x-0"
                    }
                `}
            >

                {/* Logo */}
                <div className="flex items-center gap-3 p-5 mb-8 h-24">

                    <div className="bg-blue-500 p-2 rounded-xl shrink-0">
                        <Icon
                            icon="solar:wallet-money-bold"
                            className="text-2xl"
                        />
                    </div>

                    <div
                        className={`transition-opacity whitespace-nowrap ${sidebarKecil
                                ? "md:opacity-0 md:group-hover:opacity-100"
                                : "md:opacity-100"
                            }`}
                    >
                        <h1 className="font-bold text-xl">
                            MoneyApp
                        </h1>

                        <p className="text-xs text-blue-300">
                            Financial Management Money
                        </p>
                    </div>

                </div>

                {/* Menu */}
                <div className="px-3">

                    <p
                        className={`text-xs text-blue-400 font-semibold mb-4 uppercase px-2 whitespace-nowrap ${sidebarKecil
                                ? "md:opacity-0 md:group-hover:opacity-100"
                                : "md:opacity-100"
                            }`}
                    >
                        Menu Utama
                    </p>

                    <nav className="space-y-2">

                        {menu.map((item) => (
                            <NavLink
                                key={item.link}
                                to={item.link}
                                end
                                onClick={() => setMobileOpen(false)}
                                className={({ isActive }) =>
                                    `flex items-center gap-3 px-4 py-3 rounded-xl transition ${isActive
                                        ? "bg-blue-600 text-white"
                                        : "text-blue-100 hover:text-blue-900 hover:bg-blue-100"
                                    }`
                                }
                            >
                                <Icon
                                    icon={item.icon}
                                    className="text-xl shrink-0"
                                />

                                <span
                                    className={`text-sm font-medium whitespace-nowrap ${sidebarKecil
                                            ? "md:opacity-0 md:group-hover:opacity-100"
                                            : "md:opacity-100"
                                        }`}
                                >
                                    {item.nama}
                                </span>

                            </NavLink>
                        ))}

                    </nav>
                </div>
            </aside>
        </>
    );
}

export default Sidebar;