import React, { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

const Navbar = () => {
  const [hasNotifications] = useState(true)

  const navLinkClass = ({ isActive }) =>
    `relative py-1 text-sm font-medium transition-colors duration-200 ${
      isActive
        ? 'text-white after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:rounded-full after:bg-amber-400'
        : 'text-zinc-400 hover:text-white'
    }`

  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-800 bg-zinc-950/95 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

        {/* Left: Brand Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-400 text-zinc-950 font-black text-lg shadow-sm transition-transform duration-200 group-hover:scale-105">
            V
          </div>
          <span className="text-lg font-bold tracking-tight text-white">
            VOGUE<span className="text-amber-400">.</span>
          </span>
        </Link>

        {/* Center: Navigation Links */}
        <div className="hidden md:flex items-center gap-8">
          <NavLink to="men" className={navLinkClass}>
            Men
          </NavLink>
          <NavLink to="women" className={navLinkClass}>
            Women
          </NavLink>
          <NavLink to="kids" className={navLinkClass}>
            Kids
          </NavLink>
          <NavLink
            to="sale"
            className={({ isActive }) =>
              `relative py-1 text-sm font-semibold transition-colors duration-200 ${
                isActive
                  ? 'text-rose-400 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:rounded-full after:bg-rose-500'
                  : 'text-rose-500 hover:text-rose-400'
              }`
            }
          >
            Sale
          </NavLink>
        </div>

        {/* Right: Notification Bell & Profile Card */}
        <div className="flex items-center gap-3 sm:gap-4">
          {/* Notification Bell Link */}
          <NavLink
            to="notification"
            aria-label="Notifications"
            className={({ isActive }) =>
              `relative flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
                isActive
                  ? 'border-amber-400/70 bg-zinc-800 text-amber-400'
                  : 'border-zinc-800 bg-zinc-900 text-zinc-300 hover:border-zinc-700 hover:bg-zinc-800 hover:text-white'
              }`
            }
          >
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="1.75"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0"
              />
            </svg>
            {hasNotifications && (
              <span className="absolute right-2 top-2 flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-400" />
              </span>
            )}
          </NavLink>

          {/* Vertical Divider */}
          <div className="hidden sm:block h-6 w-px bg-zinc-800" />

          {/* Profile Card Link */}
          <NavLink
            to="profile"
            className={({ isActive }) =>
              `flex items-center gap-2.5 rounded-full border py-1 pl-1 pr-3 text-left transition-colors ${
                isActive
                  ? 'border-amber-400/70 bg-zinc-800'
                  : 'border-zinc-800 bg-zinc-900 hover:border-zinc-700 hover:bg-zinc-800'
              }`
            }
          >
            <img
              src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=80&q=80"
              alt="User avatar"
              className="h-7 w-7 rounded-full object-cover ring-1 ring-zinc-700"
            />
            <div className="hidden sm:flex flex-col leading-tight">
              <span className="text-xs font-semibold text-white">Aarav K.</span>
              <span className="text-[10px] text-zinc-400">Member</span>
            </div>
            <svg
              className="hidden sm:block h-3.5 w-3.5 text-zinc-400 ml-0.5"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="2"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
            </svg>
          </NavLink>
        </div>
      </nav>
    </header>
  )
}

export default Navbar