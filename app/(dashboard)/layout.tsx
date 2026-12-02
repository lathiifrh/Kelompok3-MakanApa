import { MobileNav, Sidebar } from "@/components/Sidebar";
import { Topbar } from "@/components/Topbar";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-cream-light p-4">
      <div className="mx-auto flex max-w-[1280px] items-start gap-5">
        <Sidebar />
        <div className="min-w-0 flex-1 space-y-5">
          <Topbar />
          <MobileNav />
          {children}
        </div>
      </div>
    </div>
  );
}
