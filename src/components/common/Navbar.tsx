import { Link, useLocation } from 'react-router-dom';
import { Mic2 } from 'lucide-react';

const Navbar = () => {
  const location = useLocation();

  return (
    <nav className="fixed top-0 w-full z-50 bg-[#0f172a]/80 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-bold text-xl text-white">
          <div className="bg-purple-600 p-1.5 rounded-lg">
            <Mic2 size={20} />
          </div>
          <span>AudioEnhancer<span className="text-purple-500">.AI</span></span>
        </Link>

        <div className="flex gap-6">
          <Link
            to="/"
            className={`text-sm font-medium transition-colors ${location.pathname === '/' ? 'text-purple-400' : 'text-slate-400 hover:text-white'}`}
          >
            Asosiy
          </Link>
          <Link
            to="/workspace"
            className={`text-sm font-medium transition-colors ${location.pathname === '/workspace' ? 'text-purple-400' : 'text-slate-400 hover:text-white'}`}
          >
            Laboratoriya
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;