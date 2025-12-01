import DataTabel from "../DataTabel";

const MainPage = () => {
  return (
    // pb-12 adalah PADDING BOTTOM:
    // PADDING ini sangat penting untuk mencegah konten tertutup oleh Footer yang FIXED (tinggi h-12)
    <div className="flex-grow p-4 pb-12 bg-gray-50">
      <h1 className="text-xl font-extrabold text-gray-700 mb-4">Dashboard</h1>
      <DataTabel />
    </div>
  );
};

export default MainPage;
