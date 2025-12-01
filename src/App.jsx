import MainPage from "./components/MainPage";
import SideBar from "./components/SideBar";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import { useEffect, useState } from "react";

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timerId = setInterval(() => {
      setCurrentTime(new Date()); // Perbarui waktu setiap 1000ms (1 detik)
    }, 1000);
    return () => clearInterval(timerId); // Cleanup saat komponen di-unmount
  }, []);

  const toggleSidebar = () => {
    setIsSidebarOpen((prev) => !prev);
  };

  return (
    <div className="flex flex-col min-h-screen relative">
      {" "}
      {/* relative diperlukan untuk konteks z-index */}
      {/* 1. Sidebar */}
      <SideBar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />
      {/* 2. Main Layout Wrapper */}
      <div className="flex flex-col w-full">
        <Navbar toggleSidebar={toggleSidebar} currentTime={currentTime} />

        {/* Konten utama yang akan mengisi semua ruang sisa (flex-grow) */}
        <MainPage />

        {/* Footer yang fixed di bawah */}
        <Footer />
      </div>
    </div>
  );
}

export default App;
