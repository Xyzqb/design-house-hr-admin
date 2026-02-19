import {
    Bell,
    Menu,
    X,
    LogOut,
    Key,
    BellRing,
    HelpCircle,
    Sun,
    Moon,
    Sunrise,
} from "lucide-react";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FaUserAstronaut } from "react-icons/fa";
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import Swal from "sweetalert2";
import { logout } from "@/utils/auth";
import { useAuthStore } from "@/stores/authStore";

interface NavbarProps {
    mobileMenuOpen: boolean;
    setMobileMenuOpen: (open: boolean) => void;
}

export function Navbar({
    mobileMenuOpen,
    setMobileMenuOpen,
}: NavbarProps) {
    const [profileOpen, setProfileOpen] = useState(false);
    const [activeTitle, setActiveTitle] = useState<string | null>(null);
    const navigate = useNavigate();
    const { user } = useAuthStore();

    const [greeting, setGreeting] = useState({ text: "", icon: <Sun size={20} /> });

    useEffect(() => {
        const updateGreeting = () => {
            const hour = new Date().getHours();
            if (hour >= 5 && hour < 12) {
                setGreeting({ text: "Good Morning", icon: <Sunrise size={20} className="text-amber-500" /> });
            } else if (hour >= 12 && hour < 17) {
                setGreeting({ text: "Good Afternoon", icon: <Sun size={20} className="text-orange-500" /> });
            } else {
                setGreeting({ text: "Good Evening", icon: <Moon size={20} className="text-indigo-400" /> });
            }
        };

        updateGreeting();
        const interval = setInterval(updateGreeting, 60000); // Update every minute
        return () => clearInterval(interval);
    }, []);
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
            // ✅ Show success message FIRST
            await Swal.fire({
                title: "Logged Out!",
                text: "You have been successfully logged out",
                icon: "success",
                timer: 1500,
                showConfirmButton: false,
            });

            // ✅ Then logout (after 1.5 seconds)
            logout();
        }
    };

    return (
        <nav className="sticky top-0 z-40 w-full h-16 bg-white border-b border-slate-200 shadow-sm transition-all duration-300 no-print">
            <div className="flex items-center justify-between h-full px-4 sm:px-6">

                {/* LEFT – MOBILE TOGGLE */}
                <div className="flex items-center gap-3">
                    <button
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="lg:hidden p-2 rounded-lg hover:bg-slate-100 transition"
                    >
                        {mobileMenuOpen ? (
                            <X size={20} className="text-[#0d3c68]" />
                        ) : (
                            <Menu size={20} className="text-[#0d3c68]" />
                        )}
                    </button>

                    {/* DYNAMIC GREETING - REFINED PROFESSIONAL STYLE */}
                    <div className="hidden sm:flex items-center gap-3 px-3 py-1.5 rounded-lg bg-slate-50/50 border border-slate-200/60 group transition-all duration-300 hover:bg-white hover:border-[#0d3c68]/30 hover:shadow-[0_2px_10px_-3px_rgba(13,60,104,0.1)]">
                        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-white border border-slate-100 shadow-sm transition-all duration-500 group-hover:shadow-[#0d3c68]/10 group-hover:scale-105">
                            {greeting.icon}
                        </div>
                        <div className="flex flex-col leading-tight">
                            <div className="flex items-center gap-1.5">
                                <span className="text-[12.5px] font-medium text-slate-500 tracking-tight">
                                    {greeting.text},
                                </span>
                                <span className="text-[12.5px] font-bold text-[#0d3c68] tracking-tight">
                                    {user?.username || 'Admin'}
                                </span>
                            </div>
                            <div className="flex items-center gap-1.5 mt-0.5">
                                <div className="relative">
                                    <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                                    <div className="absolute inset-0 w-1.5 h-1.5 rounded-full bg-green-500 animate-ping opacity-75" />
                                </div>
                                <span className="text-[8.5px] font-bold text-red-600 uppercase tracking-widest">
                                    {user?.role || 'Authorized Access'}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* RIGHT – ICONS */}
                <div className="flex items-center gap-4 relative">

                    {/* Help & Support */}
                    <div className="relative">
                        <button
                            onClick={() =>
                                setActiveTitle(activeTitle === "help" ? null : "help")
                            }
                            className="p-2 rounded-lg hover:bg-slate-100 transition"
                        >
                            <HelpCircle size={18} className="text-slate-600" />
                        </button>

                        {activeTitle === "help" && (
                            <div className="whitespace-nowrap absolute top-10 right-0 bg-black text-white text-xs px-1 py-1 rounded shadow">
                                Help & Support
                            </div>
                        )}
                    </div>

                    {/* Reminder List */}
                    <div className="relative">
                        <button
                            onClick={() =>
                                setActiveTitle(activeTitle === "reminder" ? null : "reminder")
                            }
                            className="p-2 rounded-lg hover:bg-slate-100 transition"
                        >
                            <BellRing size={18} className="text-slate-600" />
                        </button>

                        {activeTitle === "reminder" && (
                            <div className="whitespace-nowrap absolute top-10 right-0 bg-black text-white text-xs px-1 py-1 rounded shadow">
                                Reminder List
                            </div>
                        )}
                    </div>

                    {/* Notifications */}
                    <div className="relative">
                        <button
                            onClick={() =>
                                setActiveTitle(activeTitle === "notify" ? null : "notify")
                            }
                            className="relative p-2 rounded-lg hover:bg-slate-100 transition"
                        >
                            <Bell size={18} className="text-slate-600" />
                            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                                3
                            </span>
                        </button>

                        {activeTitle === "notify" && (
                            <div className="whitespace-nowrap absolute top-10 right-0 bg-black text-white text-xs px-1 py-1 rounded shadow">
                                Notifications
                            </div>
                        )}
                    </div>

                    {/* Profile with Lottie Animation */}
                    <button
                        onClick={() => {
                            setProfileOpen(!profileOpen);
                            setActiveTitle(null);
                        }}
                        className="relative flex items-center gap-2 p-1.5 rounded-full hover:bg-slate-100 transition"
                    >
                        <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-[#1e3a8a] flex-shrink-0 flex items-center justify-center bg-white">
                            <DotLottieReact
                                src="https://lottie.host/cbac04e3-8912-483f-a47d-da2a87fd0bba/hFK72MWFsv.lottie"
                                loop
                                autoplay
                                style={{ width: '100%', height: '100%', transform: 'scale(1.2)' }}
                            />
                        </div>
                    </button>

                    {/* PROFILE DROPDOWN */}
                    {profileOpen && (
                        <div className="whitespace-nowrap absolute right-0 top-16 w-52 bg-white border border-slate-200 shadow-xl rounded-lg overflow-hidden z-50">

                            {/* Manage Admin Users */}
                            <button
                                onClick={() => {
                                    navigate("/admin-users");
                                    setProfileOpen(false);
                                }}
                                className="flex items-center gap-2 w-full px-4 py-2 text-sm text-slate-700 hover:bg-slate-100"
                            >
                                <FaUserAstronaut size={16} />
                                Manage Admin Users
                            </button>

                            {/* Change Password */}
                            <button
                                onClick={() => {
                                    navigate("/change-password");
                                    setProfileOpen(false);
                                }}
                                className="flex items-center gap-2 w-full px-4 py-2 text-sm text-slate-700 hover:bg-slate-100"
                            >
                                <Key size={16} />
                                Change Password
                            </button>

                            <div className="border-t border-slate-200" />

                            {/* Logout */}
                            <button
                                onClick={handleLogout}
                                className="flex items-center gap-2 w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                            >
                                <LogOut size={16} />
                                Logout
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
}
