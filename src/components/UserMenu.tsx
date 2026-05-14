import React from 'react';
import { useAuth } from '../context/AuthContext';
import { LogIn, LogOut, User as UserIcon, Cloud, CloudOff } from 'lucide-react';

export const UserMenu: React.FC = () => {
  const { user, login, logout, loading } = useAuth();

  if (loading) return <div className="w-8 h-8 rounded-full bg-slate-100 animate-pulse" />;

  if (!user) {
    return (
      <button
        onClick={login}
        className="flex items-center gap-2 px-3 py-1.5 bg-indigo-600 text-white rounded-lg text-[10px] font-bold uppercase tracking-widest hover:bg-indigo-700 transition-colors shadow-sm"
      >
        <LogIn size={14} /> Conectar y Sincronizar
      </button>
    );
  }

  return (
    <div className="flex items-center gap-3">
      <div className="flex flex-col items-end">
        <span className="text-xs font-bold text-slate-900 leading-none">{user.displayName}</span>
        <span className="text-[9px] font-medium text-emerald-500 flex items-center gap-1">
          <Cloud size={10} /> En la nube
        </span>
      </div>
      <div className="group relative">
        <button className="w-8 h-8 rounded-full bg-indigo-100 border border-indigo-200 flex items-center justify-center text-indigo-600 hover:bg-indigo-200 transition-colors">
          {user.photoURL ? (
            <img src={user.photoURL} alt="" className="w-full h-full rounded-full" />
          ) : (
            <UserIcon size={16} />
          )}
        </button>
        <div className="absolute right-0 top-full mt-2 w-48 bg-white border border-slate-100 rounded-xl shadow-xl py-1 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-all transform origin-top-right scale-95 group-hover:scale-100 z-50">
          <button
            onClick={logout}
            className="w-full flex items-center gap-2 px-4 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 transition-colors"
          >
            <LogOut size={14} /> Desconectar sesión
          </button>
        </div>
      </div>
    </div>
  );
};
