import { getUsers } from "./services/UangService";
import DataUang from "./DataUang";
import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";

import Layout from "./komponen/Layout";
import Dashboard from "./komponen/Dashboard";
import Login from "./komponen/Login";
import RiwayatTransaksi from "./komponen/RiwayatTransaksi";

import { Analytics } from "@vercel/analytics/react"

function App() {
  const [dataUang, setDataUang] = useState([]);
  const [loadingGet, setLoadingGet] = useState(true);
  const [errorGet, setErrorGet] = useState("");

  useEffect(() => {
    getUsers()
      .then((res) => {
        setDataUang(res.data);
      })
      .catch(() => {
        setErrorGet("Gagal mengambil data transaksi");
      })
      .finally(() => {
        setLoadingGet(false);
      });
  }, []);

  return (
    <>
      <Routes>
        <Route path="login" element={<Login />} />
        <Route element={<Layout />}>
          <Route path="/" element={<Dashboard dataUang={dataUang} />} />


          <Route
            path="/data-uang"
            element={
              <DataUang
                dataUang={dataUang}
                setDataUang={setDataUang}
                loadingGet={loadingGet}
                errorGet={errorGet}
              />
            }
          />

          <Route
            path="/riwayat-transaksi"
            element={
              <RiwayatTransaksi
                dataUang={dataUang}
                loadingGet={loadingGet}
                errorGet={errorGet}
              />
            }
          />

        </Route>
      </Routes>
      <Analytics />
    </>
  );
}

export default App;