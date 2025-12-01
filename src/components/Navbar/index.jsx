const Navbar = ({ toggleSidebar, currentTime }) => {
  // Fungsi untuk memformat waktu dan tanggal
  const time = currentTime.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
  const date = currentTime.toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long" });

  return (
    <nav className="bg-indigo-600 p-4 shadow-md w-full flex items-center z-20">
      {/* Tombol untuk membuka/menutup Sidebar */}
      <button onClick={toggleSidebar} className="text-white p-2 mr-4 rounded-md hover:bg-indigo-700 transition duration-150 cursor-pointer" aria-label="Toggle Sidebar">
        {/* Ikon Hamburger (Inline SVG) */}
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="4" x2="20" y1="12" y2="12"></line>
          <line x1="4" x2="20" y1="6" y2="6"></line>
          <line x1="4" x2="20" y1="18" y2="18"></line>
        </svg>
      </button>
      <div className="flex flex-col gap-2">
        <div className="text-sm font-light text-white hidden md:block">
          {time}, {date}
        </div>{" "}
        <p className="text-xs font-bold text-white">Balai GTK PROVINSI NTB</p>
      </div>
    </nav>
  );
};

export default Navbar;
