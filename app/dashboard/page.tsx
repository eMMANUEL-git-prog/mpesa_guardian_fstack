import { Suspense } from "react"
import DashboardContent from "@/components/dashboard/dashboard-content"
import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { DashboardSidebar } from "@/components/dashboard/dashboard-sidebar"

export default function DashboardPage() {
  return (
    <div className="flex h-screen bg-muted/40">
      {/* Sidebar */}
      <DashboardSidebar />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <DashboardHeader />

        <main className="flex-1 overflow-y-auto p-6">
          <Suspense fallback={<div>Loading...</div>}>
            <DashboardContent />
          </Suspense>
        </main>
      </div>
    </div>
  )
}
