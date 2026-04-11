"use client";

import { TabId } from "@/app/page";
import { useEffect, useState } from "react";
import { supabaseBrowser } from "@/lib/supabase-browser";
import {
  TrendingUp, BarChart3, History, MapPin, User, Bot, LogOut,
  Zap, Activity, Menu,
} from "lucide-react";

const NAV_ITEMS: { id: TabId; label: string; icon: React.ElementType }[] = [
  { id: "intelligence", label: "Intelligence", icon: Activity },
  { id: "simulator", label: "Simulator", icon: TrendingUp },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
  { id: "history", label: "History", icon: History },
  { id: "cities", label: "Cities", icon: MapPin },
  { id: "assistant", label: "AI Assistant", icon: Bot },
  { id: "reactor", label: "Reactor", icon: Zap },
];

const BOTTOM_ITEMS: { id: TabId; label: string; icon: React.ElementType }[] = [
  { id: "profile", label: "Profile", icon: User },
];

interface SidebarProps {
  activeTab: TabId;
  setActiveTab: (tab: TabId) => void;
  open: boolean;
  setOpen: (open: boolean) => void;
}

export function Sidebar({ activeTab, setActiveTab, open, setOpen }: SidebarProps) {
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [userName, setUserName] = useState<string | null>(null);
  const [userAvatar, setUserAvatar] = useState<string | null>(null);

  useEffect(() => {
    supabaseBrowser.auth.getUser().then(({ data: { user } }) => {
      if (user) {
        setUserEmail(user.email ?? null);
        setUserAvatar(user.user_metadata?.avatar_url ?? null);
        // Try localStorage name first, then metadata
        const storedName = localStorage.getItem("rai_name");
        setUserName(storedName || user.user_metadata?.full_name || user.email?.split("@")[0] || null);
      }
    });
  }, []);

  async function handleSignOut() {
    await supabaseBrowser.auth.signOut();
    window.location.href = "/auth";
  }

  function NavItem({ id, label, icon: Icon }: { id: TabId; label: string; icon: React.ElementType }) {
    const isActive = activeTab === id;
    
    return (
      <button
        onClick={() => setActiveTab(id)}
        className={`w-full flex items-center ${open ? "gap-3 px-4" : "justify-center px-0"} py-2.5 text-sm font-medium transition-all duration-150 relative group`}
        style={{
          color: isActive ? "var(--color-rai-acid)" : "var(--color-glass-text-dim)",
          background: isActive ? "var(--color-glass-highlight)" : "transparent",
          borderLeft: isActive ? "2px solid var(--color-rai-acid)" : "2px solid transparent",
        }}
        title={!open ? label : undefined}
      >
        <Icon
          className="w-[18px] h-[18px] flex-shrink-0 transition-colors"
          style={{ color: isActive ? "var(--color-rai-acid)" : "var(--color-glass-text-dim)" }}
        />
        {open && <span style={{ color: isActive ? "var(--color-rai-text)" : "var(--color-glass-text-dim)" }}>{label}</span>}
      </button>
    );
  }

  return (
    <aside
      className="fixed top-0 left-0 h-full z-40 flex flex-col bg-[var(--color-glass-bg)] border-r border-[var(--color-glass-border)] transition-[width] duration-300 ease-in-out overflow-x-hidden"
      style={{ width: open ? 220 : 64 }}
    >
      {/* Header */}
      <div className={`pt-3 pb-2 flex ${open ? "flex-row items-center px-3" : "flex-col items-center px-0"} flex-shrink-0 w-full`}>
        {open ? (
          <>
            <img src="/resilientAI.png" alt="ResilientAI Logo" className="w-12 h-12 object-contain drop-shadow-md" />
            <span className="font-bold text-[var(--color-rai-text)] text-[16px] tracking-tight -ml-1">ResilientAI</span>
            <div className="flex-1" />
            <button 
              onClick={() => setOpen(false)}
              className="p-1.5 rounded-lg text-[var(--color-glass-text-dim)] hover:text-[var(--color-rai-text)] hover:bg-[var(--color-glass-highlight)] transition-colors"
            >
              <Menu className="w-5 h-5 flex-shrink-0" />
            </button>
          </>
        ) : (
          <>
            <img src="/resilientAI.png" alt="ResilientAI Logo" className="w-14 h-14 object-contain drop-shadow-md mb-6" />
            <button 
              onClick={() => setOpen(true)}
              className="p-1.5 rounded-lg text-[var(--color-glass-text-dim)] hover:text-[var(--color-rai-text)] hover:bg-[var(--color-glass-highlight)] transition-colors"
            >
              <Menu className="w-5 h-5 flex-shrink-0" />
            </button>
          </>
        )}
      </div>

      {/* Separator */}
      <div className={`h-px bg-[var(--color-glass-border)] ${open ? "mx-4 mt-1 mb-3" : "mx-auto w-8 mt-2 mb-4"}`} />

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto overflow-x-hidden">
        {NAV_ITEMS.map(item => <NavItem key={item.id} {...item} />)}
      </nav>

      {/* Bottom section */}
      <div>
        {/* Separator */}
        <div className="h-px bg-[var(--color-glass-border)] my-2" />

        {BOTTOM_ITEMS.map(item => <NavItem key={item.id} {...item} />)}

        <button
          onClick={handleSignOut}
          className={`w-full flex items-center ${open ? "gap-3 px-4" : "justify-center px-0"} py-2.5 text-sm transition-all group text-[var(--color-glass-text-dim)] border-l-2 border-transparent hover:text-[var(--color-rai-orange)] hover:bg-[var(--color-glass-highlight)]`}
          title={!open ? "Logout" : undefined}
        >
          <LogOut className="w-[18px] h-[18px] flex-shrink-0" />
          {open && <span>Logout</span>}
        </button>

        {/* Separator */}
        <div className="h-px bg-[var(--color-glass-border)] my-2" />

        {/* User chip */}
        {userEmail && (
          <div className={`py-4 mb-2 flex items-center ${open ? "px-4 gap-3" : "justify-center px-0"}`}>
            {userAvatar ? (
              <img src={userAvatar} alt="avatar"
                className="w-8 h-8 rounded-full flex-shrink-0 ring-2 ring-[var(--color-rai-acid)]/30 shadow-[0_0_0_2px_var(--color-rai-acid)]/30"
              />
            ) : (
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-[var(--color-rai-obsidian)] text-xs font-bold flex-shrink-0"
                style={{ background: "linear-gradient(135deg, var(--color-rai-acid), var(--color-rai-acid))" }}
                title={!open ? (userName || userEmail) : undefined}
              >
                {(userName || userEmail || "U")[0].toUpperCase()}
              </div>
            )}
            {open && (
              <div className="min-w-0">
                <p className="text-[var(--color-rai-text)] text-xs font-semibold truncate">{userName || userEmail?.split("@")[0]}</p>
                <p className="text-[10px] truncate text-[var(--color-glass-text-dim)]">
                  Operations Lead
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </aside>
  );
}
