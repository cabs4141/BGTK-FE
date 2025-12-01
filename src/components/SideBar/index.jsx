const SideBar = ({ isOpen, toggleSidebar }) => {
  return (
    <>
      {/* Sidebar itu sendiri */}
      <div
        className={`fixed top-0 left-0 h-full w-64 bg-white shadow-xl transform transition-transform duration-300 ease-in-out z-30
          ${isOpen ? "translate-x-0" : "-translate-x-full"}`} // Kunci untuk menggeser masuk/keluar
      >
        <div className="p-4 border-b bg-indigo-900 text-white font-bold flex justify-between items-center">
          Navigasi Menu
          <button onClick={toggleSidebar} className="text-white hover:text-indigo-200 transition" aria-label="Close Sidebar">
            {/* Ikon Close (Inline SVG) */}
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" x2="6" y1="6" y2="18"></line>
              <line x1="6" x2="18" y1="6" y2="18"></line>
            </svg>
          </button>
        </div>
        <nav className="p-4 space-y-2">
          <a href="#" className="block p-2 rounded-md text-gray-700 hover:bg-indigo-100 transition">
            Beranda
          </a>
          <a href="#" className="block p-2 rounded-md text-gray-700 hover:bg-indigo-100 transition">
            Tentang Kami
          </a>
          <a href="#" className="block p-2 rounded-md text-gray-700 hover:bg-indigo-100 transition">
            Pengaturan
          </a>
        </nav>
      </div>

      {/* Overlay/Latar Belakang yang muncul saat Sidebar terbuka (untuk mobile/tablet) */}
      {isOpen && (
        <div
          onClick={toggleSidebar}
          className="fixed inset-0 bg-black opacity-50 z-20" // Klik overlay untuk menutup
        />
      )}
    </>
  );
};

export default SideBar;
