'use client';

import { FC, JSX, useState } from 'react';
import Link from 'next/link';
// import '@/styles/globals.css';
import { 
  Home, 
  Settings, 
  Command, 
  CreditCard, 
  Receipt, 
  FileText, 
  BarChart, 
  Upload, 
  FileCheck, 
  Users, 
  Briefcase, 
  File, 
  DollarSign,
  Handshake,
  GitPullRequest,
  UserCog,
  Folder,
  LayoutGrid,
  MessageSquare,
} from 'lucide-react';

interface SidebarProps {
  initialCollapsed?: boolean;
}

interface MenuItem {
  name: string;
  icon: JSX.Element;
  href: string;
}

const Sidebar: FC<SidebarProps> = ({ initialCollapsed = false }) => {
  const [activeMode, setActiveMode] = useState<'comptable' | 'client'>('comptable');

  const generalMenu: MenuItem[] = [
    { name: "Accueil", icon: <Home size={20} />, href: "/home" },
    { name: "Paramètres", icon: <Settings size={20} />, href: "/settings" },
    { name: "Extensions", icon: <Command size={20} />, href: "/extensions" },
  ];

  const gestionMenu: MenuItem[] = [
    { name: "Transactions", icon: <CreditCard size={20} />, href: "/transactions" },
    { name: "Messages", icon: <MessageSquare size={20} />, href: "/messages" },
    { name: "Pilotage et trésorerie", icon: <BarChart size={20} />, href: "/pilotage" },
    { name: "Import / Export", icon: <Upload size={20} />, href: "/impex" },
    { name: "Devis / Factures", icon: <FileCheck size={20} />, href: "/facdev" },
    { name: "Clients", icon: <Users size={20} />, href: "/clients" },
    { name: "Experts-comptables", icon: <FileText size={20} />, href: "/accountants" },
    { name: "Fournisseurs", icon: <Briefcase size={20} />, href: "/fournisseurs" },
    { name: "Documents", icon: <Folder size={20} />, href: "/documents" },
    { name: "Experts", icon: <UserCog size={20} />, href: "/featured-users" },
    { name: "Affiliations", icon: <Handshake size={20} />, href: "/affiliations" },
    { name: "Collaborations", icon: <GitPullRequest size={20} />, href: "/collaborations" },
    { name: "Workspaces", icon: <LayoutGrid size={20} />, href: "/workspaces" },
    // { name: "Factures d'achat", icon: <Receipt size={20} />, href: "/factures-achat" },
    // { name: "Factures de vente", icon: <FileText size={20} />, href: "/factures-vente" },
    // { name: "Documents", icon: <File size={20} />, href: "/documents" },
    // { name: "Notes de frais", icon: <DollarSign size={20} />, href: "/frais" },
  ];

  return (
    // h-screen
    <div className={`border-r border-gray-200 transition-all duration-300 ${initialCollapsed ? 'w-16' : 'w-64'} overflow-x-hidden`}>
      {/* Mode Toggle */}
      <div className="flex mx-2 mt-3 mb-5 border border-gray-200 rounded-lg overflow-hidden">
        <button
          onClick={() => setActiveMode('comptable')}
          className={`py-2 flex-1 text-sm text-center transition-colors ${
            activeMode === 'comptable' 
              // ? 'bg-amber-200 font-semibold' 
              ? 'bg-cyan-200 font-semibold' 
              : 'bg-white hover:bg-gray-50'
          }`}
        >
          {initialCollapsed ? 'C' : 'Comptable'}
        </button>
        <button
          onClick={() => setActiveMode('client')}
          className={`py-2 flex-1 text-sm text-center transition-colors ${
            activeMode === 'client' 
              ? 'bg-cyan-200 font-semibold' 
              : 'bg-white hover:bg-gray-50'
          }`}
        >
          {initialCollapsed ? 'L' : 'Client'}
        </button>
      </div>

      {/* General Section */}
      <div className="mb-6 px-3">
        {!initialCollapsed && (
          <h3 className="text-lg font-semibold mb-2 text-gray-900">Général</h3>
        )}
        <div className="pl-1">
          {generalMenu.map((item) => (
            <Link
              href={item.href}
              key={item.name}
              className="flex items-center gap-3 py-2 px-2 rounded-md hover:bg-gray-100 transition-colors mb-1 text-gray-700 hover:text-gray-900"
            >
              <span>{item.icon}</span>
              {!initialCollapsed && <span className="text-sm">{item.name}</span>}
            </Link>
          ))}
        </div>
      </div>

      {/* Gestion Section */}
      <div className="px-3">
        {!initialCollapsed && (
          <h3 className="text-lg font-semibold mb-2 text-gray-900">Gestion</h3>
        )}
        <div className="pl-1">
          {gestionMenu.map((item) => (
            <Link
              href={item.href}
              key={item.name}
              className="flex items-center gap-3 py-2 px-2 rounded-md hover:bg-gray-100 transition-colors mb-1 text-gray-700 hover:text-gray-900"
            >
              <span>{item.icon}</span>
              {!initialCollapsed && <span className="text-sm">{item.name}</span>}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;