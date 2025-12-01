const Footer = () => {
  return (
    <div
      className="bg-white 
                 shadow-xl
                 w-full h-12 
                 fixed bottom-0 left-0 
                 flex items-center justify-center text-sm text-gray-600 
                 z-10" // z-10 memastikan Footer ada di lapisan atas (di atas konten)
    >
      <p>Rumah Data | © BGTK NTB 2025 </p>
    </div>
  );
};
export default Footer;
