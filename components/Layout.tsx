import { FC, ReactNode, useState } from 'react';
import Header from './Header';
import Sidebar from './Sidebar';
import { useAuth } from "@/contexts/AuthContext";
import { Loader2 } from "lucide-react";

interface LayoutProps {
  children: ReactNode;
  logoText?: string;
  activeLink?: string;
}

const Layout: FC<LayoutProps> = ({ 
  children, 
  logoText = "rapidco", 
  activeLink = "Accueil" 
}) => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const { user, loading: authLoading } = useAuth();

  if (authLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header fixe */}
      <Header 
        logoText={logoText} 
        activeLink={activeLink} 
        onToggleSidebar={() => setSidebarCollapsed(!sidebarCollapsed)} 
        sidebarCollapsed={sidebarCollapsed}
      />
      
      {/* Main content & Sidebar all scrollable */}
      {/*overflow-y-auto*/}
      <div className="flex flex-1 overflow-hidden">
        {/* Scrollable sidebar */}
        <div className="h-[calc(100vh-64px)] overflow-y-auto border-r border-gray-200">
          <Sidebar initialCollapsed={sidebarCollapsed} />
        </div>
        {/* Scrollable main content */}
        <main className="flex-1 overflow-y-auto h-[calc(100vh-64px)]">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;