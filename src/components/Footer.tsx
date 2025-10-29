export default function Footer() {
  return (
    <footer className="flex flex-col items-center w-full mt-8 space-y-6 pb-10">
      <div className="flex space-x-6">
        <div className="w-16 h-16 bg-gray-300 rounded-full flex items-center justify-center text-sm">
          项目1
        </div>
        <div className="w-16 h-16 bg-gray-300 rounded-full flex items-center justify-center text-sm">
          项目2
        </div>
        <div className="w-16 h-16 bg-gray-300 rounded-full flex items-center justify-center text-sm">
          项目3
        </div>
      </div>

      <button className="px-6 py-2 rounded-full bg-[#f5f1ff] text-[#333] shadow-sm hover:bg-[#ece7ff] transition">
        联系我们
      </button>
    </footer>
  );
}
