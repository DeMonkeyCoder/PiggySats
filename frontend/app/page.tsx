"use client"

import { useState } from "react"
import { ChevronRight, BarChart3, Users, User, FileText, Settings, Wallet, Timer } from "lucide-react"
import { Button } from "@/components/ui/button"
import DashboardPage from "./dashboard/page"
import ParticipantsPage from "./participants/page"
import MyAccountPage from "./my-account/page"
import ContractInfoPage from "./contract-info/page"
import AdminPanelPage from "./admin-panel/page"

export default function PiggySatsApp() {
  const [activeSection, setActiveSection] = useState("dashboard")
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)

  return (
    <div className="flex h-screen bg-slate-50">
      {/* Sidebar */}
      <div
        className={`${sidebarCollapsed ? "w-16" : "w-70"} bg-white border-r border-slate-200 transition-all duration-300 fixed md:relative z-50 md:z-auto h-full md:h-auto ${!sidebarCollapsed ? "md:block" : ""}`}
      >
        <div className="p-4">
          <div className="flex items-center justify-between mb-8">
            <div className={`${sidebarCollapsed ? "hidden" : "block"}`}>
              <h1 className="text-orange-600 font-bold text-lg tracking-wider">PiggySats </h1>
              <p className="text-slate-500 text-xs">Bitcoin Savings Contract</p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              className="text-slate-400 hover:text-orange-600"
            >
              <ChevronRight
                className={`w-4 h-4 sm:w-5 sm:h-5 transition-transform ${sidebarCollapsed ? "" : "rotate-180"}`}
              />
            </Button>
          </div>

          <nav className="space-y-2">
            {[
              { id: "dashboard", icon: BarChart3, label: "Dashboard" },
              { id: "participants", icon: Users, label: "Participants" },
              { id: "my-account", icon: User, label: "My Account" },
              { id: "contract-info", icon: FileText, label: "Contract Info" },
              { id: "admin-panel", icon: Settings, label: "Admin Panel" },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={`w-full flex items-center gap-3 p-3 rounded transition-colors ${
                  activeSection === item.id
                    ? "bg-orange-600 text-white"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                }`}
              >
                <item.icon className="w-5 h-5 md:w-5 md:h-5 sm:w-6 sm:h-6" />
                {!sidebarCollapsed && <span className="text-sm font-medium">{item.label}</span>}
              </button>
            ))}
          </nav>

          {!sidebarCollapsed && (
            <div className="mt-8 p-4 bg-slate-100 border border-slate-200 rounded">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-xs text-slate-900 font-medium">CONTRACT ACTIVE</span>
              </div>
              <div className="text-xs text-slate-600">
                <div>Cycle 2 of 5</div>
                <div>Participants: 5/5</div>
                <div>Total Locked: 5.2 BTC</div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Overlay */}
      {!sidebarCollapsed && (
        <div className="fixed inset-0 bg-black/50 z-40 md:hidden" onClick={() => setSidebarCollapsed(true)} />
      )}

      {/* Main Content */}
      <div className={`flex-1 flex flex-col ${!sidebarCollapsed ? "md:ml-0" : ""}`}>
        {/* Header */}
        <div className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6">
          <div className="flex items-center gap-4">
            <div className="text-sm text-slate-600">
              PiggySats /{" "}
              <span className="text-orange-600 font-medium">{activeSection.replace("-", " ").toUpperCase()}</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1 bg-orange-100 rounded-full">
              <Timer className="w-3 h-3 text-orange-600" />
              <span className="text-xs text-orange-700 font-medium">Cycle 2 - Active</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              size="sm"
              className="text-slate-600 border-slate-300 hover:bg-slate-50 bg-transparent"
            >
              <Wallet className="w-4 h-4 mr-2" />
              Connect BTC Wallet
            </Button>
          </div>
        </div>

        {/* Dashboard Content */}
        <div className="flex-1 overflow-auto bg-slate-50">
          {activeSection === "dashboard" && <DashboardPage />}
          {activeSection === "participants" && <ParticipantsPage />}
          {activeSection === "my-account" && <MyAccountPage />}
          {activeSection === "contract-info" && <ContractInfoPage />}
          {activeSection === "admin-panel" && <AdminPanelPage />}
        </div>

        {/* Footer */}
        <div className="h-12 bg-white border-t border-slate-200 flex items-center justify-between px-6">
          <div className="flex items-center gap-6 text-xs text-slate-500">
            <span>Contract: bc1q...7x8k</span>
            <a href="#" className="hover:text-orange-600">
              Docs
            </a>
            <a href="#" className="hover:text-orange-600">
              FAQ
            </a>
            <a href="#" className="hover:text-orange-600">
              Support
            </a>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-600">
            <Timer className="w-3 h-3" />
            <span>3 days until next cycle</span>
          </div>
        </div>
      </div>
    </div>
  )
}
