import { Skull, Menu } from "lucide-react";

export default function AppHeader() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 p-4">
      <div className="flex items-center justify-between max-w-7xl mx-auto">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-red-600 rounded-lg flex items-center justify-center pulse-red">
            <Skull className="text-white text-xl" size={24} />
          </div>
          <h1 className="text-2xl font-dramatic text-white tracking-widest">DETH</h1>
        </div>
        <button className="text-white/70 hover:text-white transition-colors">
          <Menu className="text-xl" size={24} />
        </button>
      </div>
    </header>
  );
}
