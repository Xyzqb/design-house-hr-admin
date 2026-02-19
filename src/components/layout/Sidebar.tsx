import { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import * as LucideIcons from 'lucide-react';
import {
  ChevronRight,
  LogOut,
  X,
  Menu as MenuIcon,
  ChevronLeft
} from 'lucide-react';
import { sidebarApi } from '@/lib/api';
import { cn } from '@/lib/utils';
import { logout } from "@/utils/auth";
import Swal from "sweetalert2";

interface SidebarProps {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
}

interface SidebarItemType {
  _id: string;
  label: string;
  type: 'heading' | 'item' | 'dropdown';
  path?: string;
  icon?: string;
  children?: SidebarItemType[];
}

// Helper function outside Sidebar to prevent remounting
const isChildActive = (item: SidebarItemType, currentPath: string): boolean => {
  if (item.path && currentPath === item.path) return true;
  if (item.children && item.children.length > 0) {
    return item.children.some(child => isChildActive(child, currentPath));
  }
  return false;
};

const NavItem = ({
  item,
  depth = 0,
  isMobile = false,
  sidebarOpen,
  openDropdownId,
  toggleDropdown,
  locationPath,
  setMobileMenuOpen
}: {
  item: SidebarItemType,
  depth?: number,
  isMobile?: boolean,
  sidebarOpen: boolean,
  openDropdownId: string | null,
  toggleDropdown: (id: string) => void,
  locationPath: string,
  setMobileMenuOpen: (open: boolean) => void
}) => {
  const isActive = item.path ? locationPath === item.path : false;
  const isExpanded = openDropdownId === item._id;

  const IconComponent = item.icon ? (LucideIcons as any)[item.icon] : null;

  if (item.type === 'heading') {
    return (sidebarOpen || isMobile) ? (
      <h3 className={cn(
        "px-3 mt-4 mb-1 text-[10px] font-bold text-[#0d3c68] uppercase tracking-widest opacity-90",
        depth > 0 && "ml-4"
      )}>
        {item.label}
      </h3>
    ) : <div className="h-2" />;
  }

  if (item.type === 'item' && item.path) {
    return (
      <NavLink
        to={item.path}
        className={({ isActive }) => cn(
          "flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200 group relative",
          depth > 0 ? "py-1.5 text-[12px]" : "py-2 text-[13px]",
          isActive
            ? "bg-[#0d3c68]/10 text-[#0d3c68] font-semibold"
            : cn(
              depth > 0 ? "text-slate-700" : "text-slate-800",
              "font-medium hover:bg-[#0d3c68]/5 hover:text-[#0d3c68]"
            )
        )}
        title={(!sidebarOpen && !isMobile) ? item.label : undefined}
        onClick={() => isMobile && setMobileMenuOpen(false)}
      >
        {IconComponent && <IconComponent size={depth > 0 ? 16 : 18} className={cn("shrink-0 transition-colors", isActive ? "text-[#0d3c68]" : cn(depth > 0 ? "text-slate-700" : "text-slate-800", "group-hover:text-[#0d3c68]"))} />}
        {(sidebarOpen || isMobile) && (
          <span className="truncate">{item.label}</span>
        )}
        {!sidebarOpen && !isMobile && (
          <div className="absolute left-full ml-2 px-2 py-1 bg-slate-900 text-white text-[11px] rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-50 shadow-lg">
            {item.label}
          </div>
        )}
      </NavLink>
    );
  }

  if (item.type === 'dropdown') {
    return (
      <div className="space-y-0.5">
        <button
          onClick={() => toggleDropdown(item._id)}
          className={cn(
            "w-full flex items-center gap-3 px-3 rounded-lg transition-all duration-200 group relative",
            depth > 0 ? "py-1.5 text-[12px]" : "py-2 text-[12.5px]",
            (isExpanded || isChildActive(item, locationPath))
              ? "text-[#0d3c68] bg-[#0d3c68]/10 font-semibold"
              : cn(
                depth > 0 ? "text-slate-700" : "text-slate-700",
                "font-medium hover:bg-[#0d3c68]/5 hover:text-[#0d3c68]"
              )
          )}
          title={(!sidebarOpen && !isMobile) ? item.label : undefined}
        >
          {IconComponent && <IconComponent size={depth > 0 ? 16 : 18} className={cn("shrink-0", (isExpanded || isChildActive(item, locationPath)) ? "text-[#0d3c68]" : "text-slate-900 group-hover:text-[#0d3c68]")} />}
          {(sidebarOpen || isMobile) && (
            <>
              <span className="flex-1 text-left truncate">{item.label}</span>
              <ChevronRight size={14} className={cn("opacity-40 transition-transform duration-300", isExpanded && "rotate-90")} />
            </>
          )}
        </button>

        <div className={cn(
          "grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]",
          isExpanded ? "grid-rows-[1fr] opacity-100 mt-0.5" : "grid-rows-[0fr] opacity-0 mt-0"
        )}>
          <div className="overflow-hidden border-l-2 border-[#2f76a6]/60 ml-8 pl-2 space-y-0.5">
            <div className={cn(
              "transition-transform duration-300 ease-out",
              isExpanded ? "translate-y-0" : "-translate-y-2"
            )}>
              {item.children?.map((child) => (
                <NavItem
                  key={child._id}
                  item={child}
                  depth={depth + 1}
                  isMobile={isMobile}
                  sidebarOpen={sidebarOpen}
                  openDropdownId={openDropdownId}
                  toggleDropdown={toggleDropdown}
                  locationPath={locationPath}
                  setMobileMenuOpen={setMobileMenuOpen}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return null;
};

export function Sidebar({
  sidebarOpen,
  setSidebarOpen,
  mobileMenuOpen,
  setMobileMenuOpen
}: SidebarProps) {
  const location = useLocation();
  const [menuItems, setMenuItems] = useState<SidebarItemType[]>([]);
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);
  const [hasManuallyToggled, setHasManuallyToggled] = useState(false);

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        const data = await sidebarApi.getTree();
        setMenuItems(data);
      } catch (error) {
        console.error("Failed to fetch sidebar items:", error);
      }
    };
    fetchMenu();
  }, []);

  // Auto-expand active dropdown on load or path change
  useEffect(() => {
    if (menuItems.length > 0 && !hasManuallyToggled) {
      const activeDropdown = menuItems.find(
        (item) => item.type === "dropdown" && isChildActive(item, location.pathname)
      );
      if (activeDropdown) {
        setOpenDropdownId(activeDropdown._id);
      }
    }
  }, [location.pathname, menuItems, hasManuallyToggled]);

  const toggleDropdown = (id: string) => {
    setHasManuallyToggled(true);
    setOpenDropdownId(prevId => (prevId === id ? null : id));
  };

  const handleLogout = async () => {
    const result = await Swal.fire({
      title: "Logout?",
      text: "You will be logged out from admin panel",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, Logout",
      cancelButtonText: "Cancel",
    });

    if (result.isConfirmed) {
      await Swal.fire({
        title: "Logged Out!",
        text: "You have been successfully logged out",
        icon: "success",
        timer: 1500,
        showConfirmButton: false,
      });
      logout();
    }
  };

  return (
    <>
      {/* DESKTOP SIDEBAR */}
      <aside
        className={cn(
          "fixed top-0 left-0 h-full z-50 transition-all duration-300 ease-in-out hidden lg:block no-print",
          sidebarOpen ? "w-64" : "w-16"
        )}
      >
        <div className="flex flex-col h-full bg-white text-slate-700 overflow-hidden shadow-sm border-r-2 border-[#2f7ea6]">
          {/* BRANDING */}
          <div className="h-16 flex items-center justify-between px-4 border-b border-slate-100 shrink-0 bg-slate-50/50">
            {(sidebarOpen) && (
              <div className="flex items-center">
                <img src="/logo.png" alt="Logo" className="h-8 w-auto object-contain brightness-90 contrast-125 drop-shadow-md" />
              </div>
            )}

            {!mobileMenuOpen && (
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="p-1.5 rounded-lg bg-[#2f7ea6] text-white hover:bg-[#2f7ea6]/90 transition-colors hidden lg:block shadow-sm"
              >
                {sidebarOpen ? <ChevronLeft size={18} /> : <MenuIcon size={18} />}
              </button>
            )}
          </div>

          {/* NAVIGATION ITEMS */}
          <nav className="flex-1 overflow-y-auto py-3 px-3 space-y-0.5 custom-scrollbar">
            {menuItems.map((item) => (
              <NavItem
                key={item._id}
                item={item}
                sidebarOpen={sidebarOpen}
                openDropdownId={openDropdownId}
                toggleDropdown={toggleDropdown}
                locationPath={location.pathname}
                setMobileMenuOpen={setMobileMenuOpen}
              />
            ))}
          </nav>

          {/* FOOTER */}
          <div className="p-3 border-t border-slate-100 shrink-0 bg-slate-50/30">
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-3 py-2 text-red-600 bg-red-50 rounded-lg transition-all group"
              title={!sidebarOpen ? "Logout" : undefined}
            >
              <LogOut size={18} className="shrink-0 group-hover:scale-110 transition-transform" />
              {(sidebarOpen) && <span className="text-[13px] font-medium">Log Out</span>}
            </button>
          </div>
        </div>
      </aside>

      {/* MOBILE SIDEBAR (Drawer) */}
      <div
        className={cn(
          "fixed inset-0 z-[60] lg:hidden transition-opacity duration-300",
          mobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
      >
        {/* Overlay */}
        <div
          className="absolute inset-0 bg-slate-900/40 backdrop-blur-[2px]"
          onClick={() => setMobileMenuOpen(false)}
        />

        <aside
          className={cn(
            "absolute top-0 left-0 h-full w-72 transition-transform duration-300 ease-in-out bg-white shadow-xl",
            mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
          )}
        >
          <div className="flex flex-col h-full bg-white text-slate-700">
            {/* BRANDING */}
            <div className="h-16 flex items-center justify-between px-4 border-b border-slate-100 shrink-0 bg-slate-50/50">
              <div className="flex items-center">
                <img src="/logo.png" alt="Logo" className="h-8 w-auto object-contain brightness-90 contrast-125 drop-shadow-md" />
              </div>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-1.5 rounded-lg hover:bg-slate-200/50 text-slate-500"
              >
                <X size={18} />
              </button>
            </div>

            {/* NAVIGATION ITEMS */}
            <nav className="flex-1 overflow-y-auto py-3 px-3 space-y-0.5 custom-scrollbar">
              {menuItems.map((item) => (
                <NavItem
                  key={item._id}
                  item={item}
                  isMobile={true}
                  sidebarOpen={true}
                  openDropdownId={openDropdownId}
                  toggleDropdown={toggleDropdown}
                  locationPath={location.pathname}
                  setMobileMenuOpen={setMobileMenuOpen}
                />
              ))}
            </nav>

            {/* FOOTER */}
            <div className="p-3 border-t border-slate-100 shrink-0 bg-slate-50/30">
              <button
                className="w-full flex items-center gap-3 px-3 py-2 text-red-600 bg-red-50 rounded-lg transition-all"
                onClick={handleLogout}
              >
                <LogOut size={18} className="shrink-0" />
                <span className="text-[13px] font-medium">Log Out</span>
              </button>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
