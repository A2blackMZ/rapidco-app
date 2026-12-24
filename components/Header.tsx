"use client"

import type { FC } from "react"
import Link from "next/link"
import { User, PanelLeft, Bell, Search } from "lucide-react"
import { useAuth } from "@/contexts/AuthContext"
import { useNotifications } from "@/contexts/NotificationContext"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { LogOut } from "lucide-react"
import { Button } from "react-day-picker"

interface NavbarProps {
  logoText?: string
  activeLink?: string
  onToggleSidebar: () => void
  sidebarCollapsed: boolean
}

const Navbar: FC<NavbarProps> = ({
  logoText = "rapidco",
  activeLink = "Accueil",
  onToggleSidebar,
  sidebarCollapsed,
}) => {
  const { user, logout } = useAuth()
  const { unreadCount } = useNotifications()
  const navLinks = [
    { name: "Accueil", href: "/" },
    { name: "Entreprises", href: "/devis" },
    { name: "Utilisateurs", href: "/utilisateurs" },
    { name: "Aide et support", href: "/support" },
  ]

  return (
    <nav className="flex items-center justify-between px-4 py-3 border-b border-gray-400      w-ful top-0 right-0 bg-white">
      {/* Logo and Sidebar Toggle Button */}
      <div className="flex items-center gap-4">
        <button onClick={onToggleSidebar} className="text-cyan-900 hover:text-cyan-500 transition-colors">
          <PanelLeft size={20} />
        </button>
        <div className="font-bold text-xl md:text-2xl text-cyan-900">
          <span>{logoText}</span>
        </div>
      </div>

      {/* Navigation Links - Positionnés à gauche */}
      <ul className="hidden md:flex items-center gap-8 lg:gap-6 -ml-32">
        {navLinks.map((link) => (
          <li key={link.name}>
            <Link
              href={link.href}
              className={`text-base lg:text-lg font-medium ${activeLink === link.name ? "text-cyan-500" : "text-gray-900 hover:text-cyan-500 transition-colors"}`}
            >
              {link.name}
            </Link>
          </li>
        ))}
      </ul>

      {/* Mobile Menu Button - Visible on mobile only */}
      <div className="md:hidden flex items-center">
        <button className="text-cyan-900 hover:text-cyan-500 transition-colors">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      {/* User Profile Button with Search */}
      <div className="flex items-center gap-4">
        {/* Champ de recherche compact à droite */}
        {user && (
          <div className="hidden md:flex items-center gap-4">
            <div className="relative w-256">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-gray-400" />
              </div>
              <input
                type="text"
                className="block w-full pl-9 pr-3 py-1.5 text-sm border border-gray-300 rounded-lg bg-gray-50 focus:outline-none focus:ring-1 focus:ring-cyan-500 focus:border-transparent"
                placeholder="Rechercher..."
                onKeyDown={(e) => {
                  if (e.key === "/") {
                    e.preventDefault()
                    ;(e.target as HTMLInputElement).focus()
                  } else if (e.key === "Enter") {
                    const query = (e.target as HTMLInputElement).value
                    if (query.trim()) {
                      window.location.href = `/search?q=${encodeURIComponent(query)}`
                    }
                  }
                }}
              />
            </div>

            {/* Icône de notifications */}
            <Link
              href="/notifications"
              className="relative p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
            >
              <Bell size={18} className="text-gray-700" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {unreadCount > 99 ? "99+" : unreadCount}
                </span>
              )}
            </Link>
          </div>
        )}

        {user ? (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="w-8 h-8 bg-teal-400 rounded-full flex items-center justify-center text-white hover:bg-cyan-500 transition-colors">
                <User size={16} />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <div className="flex items-center justify-start gap-2 p-2">
                <div className="flex flex-col space-y-1 leading-none">
                  <p className="font-medium">{user.username}</p>
                  <p className="text-sm text-muted-foreground">{user.email}</p>
                </div>
              </div>
              <DropdownMenuItem asChild>
                <Link href="/dashboard">Dashboard</Link>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={logout} className="text-red-600 cursor-pointer">
                <LogOut className="mr-2 h-4 w-4" />
                <span>Log out</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        ) : (
          <div className="flex items-center space-x-4">
            <Link href="/signin">
              {/* <Button variant="ghost">Sign In</Button> */}
              <Button>Se connecter</Button>
            </Link>
            <Link href="/signup">
              <Button>S'inscrire</Button>
            </Link>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar
