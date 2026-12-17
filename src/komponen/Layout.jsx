import { useState } from "react";
import { Outlet } from "react-router-dom";

import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

function Layout() {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [sidebarKecil, setSidebarKecil] = useState(false);

    return (
        <div className="min-h-screen bg-blue-50">

            <Sidebar
                mobileOpen={mobileOpen}
                setMobileOpen={setMobileOpen}
                sidebarKecil={sidebarKecil}
            />

            <div
                className={`min-h-screen transition-all duration-300 ${sidebarKecil ? "md:ml-20" : "md:ml-64"
                    }`}
            >

                <Navbar
                    setMobileOpen={setMobileOpen}
                    setSidebarKecil={setSidebarKecil}
                />

                <main className="p-4 sm:p-6">
                    <Outlet />
                </main>

            </div>
        </div>
    );
}

export default Layout;