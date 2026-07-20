'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function Navigation() {
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path;

  return (
    <>
      {/* Mobile Top App Bar */}
      <header className="md:hidden bg-surface dark:bg-on-background fixed top-0 w-full z-50 border-b border-outline-variant dark:border-outline flat no shadows h-touch-target-min">
        <div className="flex items-center justify-between px-margin-mobile h-full w-full max-w-container-max mx-auto">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary dark:text-primary-fixed">account_circle</span>
          </div>
          <h1 className="font-headline-md text-headline-md font-bold text-primary dark:text-primary-fixed">Saksham</h1>
          <button className="text-primary dark:text-primary-fixed hover:bg-surface-container-low dark:hover:bg-primary-container transition-colors cursor-pointer active:scale-95 duration-150 p-2 rounded-full">
            <span className="material-symbols-outlined">notifications</span>
          </button>
        </div>
      </header>

      {/* Desktop Navigation Drawer */}
      <aside className="hidden md:flex flex-col h-full w-80 fixed left-0 top-0 z-[60] bg-surface dark:bg-on-background border-r border-outline-variant shadow-md">
        {/* Profile Header */}
        <div className="p-6 border-b border-outline-variant flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-primary-container flex items-center justify-center text-on-primary-container font-headline-sm">CU</div>
          <div>
            <h2 className="font-interactive-lg text-interactive-lg text-primary dark:text-primary-fixed">Citizen User</h2>
            <p className="font-body-sm text-body-sm text-on-surface-variant dark:text-outline-variant flex items-center gap-1">
              <span className="material-symbols-outlined text-sm text-on-tertiary-container">verified</span> Verified Profile
            </p>
            <p className="font-label-caps text-label-caps text-outline mt-1">v1.0.2</p>
          </div>
        </div>
        
        {/* Navigation Links */}
        <nav className="flex flex-col py-8 gap-2 px-4 flex-1">
          <Link href="/" className={`flex items-center gap-3 px-4 py-3 rounded-r-full duration-200 ease-in-out ${isActive('/') ? 'bg-primary-fixed dark:bg-primary-container text-on-primary-fixed dark:text-on-primary-container font-bold' : 'text-on-surface-variant dark:text-outline-variant hover:bg-surface-container-low dark:hover:bg-surface-variant'}`}>
            <span className="material-symbols-outlined">dashboard</span>
            Dashboard
          </Link>
          <Link href="/flow" className={`flex items-center gap-3 px-4 py-3 rounded-r-full duration-200 ease-in-out ${isActive('/flow') ? 'bg-primary-fixed dark:bg-primary-container text-on-primary-fixed dark:text-on-primary-container font-bold' : 'text-on-surface-variant dark:text-outline-variant hover:bg-surface-container-low dark:hover:bg-surface-variant'}`}>
            <span className="material-symbols-outlined">edit_note</span>
            My Filings
          </Link>
          <Link href="/assistant" className={`flex items-center gap-3 px-4 py-3 rounded-r-full duration-200 ease-in-out ${isActive('/assistant') ? 'bg-primary-fixed dark:bg-primary-container text-on-primary-fixed dark:text-on-primary-container font-bold' : 'text-on-surface-variant dark:text-outline-variant hover:bg-surface-container-low dark:hover:bg-surface-variant'}`}>
            <span className="material-symbols-outlined">smart_toy</span>
            Assistant
          </Link>
          <Link href="/vault" className={`flex items-center gap-3 px-4 py-3 rounded-r-full duration-200 ease-in-out ${isActive('/vault') ? 'bg-primary-fixed dark:bg-primary-container text-on-primary-fixed dark:text-on-primary-container font-bold' : 'text-on-surface-variant dark:text-outline-variant hover:bg-surface-container-low dark:hover:bg-surface-variant'}`}>
            <span className="material-symbols-outlined">folder_open</span>
            Documents
          </Link>
        </nav>

        <div className="p-4 border-t border-outline-variant flex flex-col gap-2">
          <a className="flex items-center gap-3 px-4 py-3 text-on-surface-variant dark:text-outline-variant hover:bg-surface-container-low dark:hover:bg-surface-variant transition-all duration-200 ease-in-out rounded-r-full" href="#">
            <span className="material-symbols-outlined">settings</span>
            Settings
          </a>
          <a className="flex items-center gap-3 px-4 py-3 text-on-surface-variant dark:text-outline-variant hover:bg-surface-container-low dark:hover:bg-surface-variant transition-all duration-200 ease-in-out rounded-r-full" href="#">
            <span className="material-symbols-outlined">help</span>
            Help
          </a>
        </div>
      </aside>

      {/* Mobile Bottom Navigation Bar */}
      <nav className="md:hidden fixed bottom-0 w-full z-50 rounded-t-xl bg-surface-container-lowest dark:bg-on-background border-t border-outline-variant shadow-sm h-16 px-2 pb-safe">
        <div className="flex justify-around items-center w-full h-full">
          <Link href="/" className={`flex flex-col items-center justify-center rounded-full px-4 py-1 active:scale-90 transition-transform ${isActive('/') ? 'bg-secondary-container dark:bg-on-secondary-fixed-variant text-on-secondary-container dark:text-secondary-fixed-dim' : 'text-on-surface-variant dark:text-outline-variant hover:text-primary dark:hover:text-primary-fixed'}`}>
            <span className={`material-symbols-outlined ${isActive('/') ? 'fill' : ''}`}>home</span>
            <span className="font-label-caps text-label-caps mt-1">Home</span>
          </Link>
          <Link href="/flow" className={`flex flex-col items-center justify-center rounded-full px-4 py-1 active:scale-90 transition-transform ${isActive('/flow') ? 'bg-secondary-container dark:bg-on-secondary-fixed-variant text-on-secondary-container dark:text-secondary-fixed-dim' : 'text-on-surface-variant dark:text-outline-variant hover:text-primary dark:hover:text-primary-fixed'}`}>
            <span className={`material-symbols-outlined ${isActive('/flow') ? 'fill' : ''}`}>description</span>
            <span className="font-label-caps text-label-caps mt-1">My Filings</span>
          </Link>
          <Link href="/assistant" className={`flex flex-col items-center justify-center rounded-full px-4 py-1 active:scale-90 transition-transform ${isActive('/assistant') ? 'bg-secondary-container dark:bg-on-secondary-fixed-variant text-on-secondary-container dark:text-secondary-fixed-dim' : 'text-on-surface-variant dark:text-outline-variant hover:text-primary dark:hover:text-primary-fixed'}`}>
            <span className={`material-symbols-outlined ${isActive('/assistant') ? 'fill' : ''}`}>smart_toy</span>
            <span className="font-label-caps text-label-caps mt-1">Assistant</span>
          </Link>
          <Link href="/vault" className={`flex flex-col items-center justify-center rounded-full px-4 py-1 active:scale-90 transition-transform ${isActive('/vault') ? 'bg-secondary-container dark:bg-on-secondary-fixed-variant text-on-secondary-container dark:text-secondary-fixed-dim' : 'text-on-surface-variant dark:text-outline-variant hover:text-primary dark:hover:text-primary-fixed'}`}>
            <span className={`material-symbols-outlined ${isActive('/vault') ? 'fill' : ''}`}>folder_open</span>
            <span className="font-label-caps text-label-caps mt-1">Documents</span>
          </Link>
        </div>
      </nav>
    </>
  );
}
