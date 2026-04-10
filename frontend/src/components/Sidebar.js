import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Users, Shield, Calendar, Trophy, BarChart3, Menu, X } from 'lucide-react';

const Sidebar = () => {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const navigation = [
    { name: 'Dashboard', href: '/', icon: LayoutDashboard },
    { name: 'Players', href: '/players', icon: Users },
    { name: 'Teams', href: '/teams', icon: Shield },
    { name: 'Matches', href: '/matches', icon: Calendar },
    { name: 'Tournaments', href: '/tournaments', icon: Trophy },
    { name: 'Statistics', href: '/statistics', icon: BarChart3 },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <>
      {/* Mobile menu button */}
      <button
        data-testid="mobile-menu-button"
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-[#141414] border border-white/10 text-white"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Sidebar */}
      <div
        className={`${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0 fixed lg:sticky top-0 left-0 h-screen w-64 bg-[#0A0A0A] border-r border-white/10 transition-all duration-200 ease-out z-40`}
      >
        <div className="p-6">
          <h1 className="font-heading text-2xl font-black tracking-tighter uppercase text-white">
            CRICKET
            <span className="text-[#007AFF] block">MANAGER</span>
          </h1>
        </div>

        <nav className="px-3 space-y-1">
          {navigation.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.name}
                to={item.href}
                data-testid={`nav-${item.name.toLowerCase()}`}
                onClick={() => setIsOpen(false)}
                className={`
                  flex items-center gap-3 px-3 py-3 text-sm font-medium tracking-wide
                  transition-all duration-200 ease-out
                  ${
                    isActive(item.href)
                      ? 'bg-[#007AFF] text-white border-l-2 border-[#007AFF]'
                      : 'text-[#888888] hover:bg-white/5 hover:text-white border-l-2 border-transparent'
                  }
                `}
              >
                <Icon size={20} />
                <span className="uppercase tracking-wider text-xs font-bold">{item.name}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 z-30"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
};

export default Sidebar;
