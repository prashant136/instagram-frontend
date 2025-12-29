import { Outlet } from "react-router-dom";
import { Sidebar } from "../../features/sidebar/Sidebar";
import { BottomNav } from "../../features/sidebar/BottomNav";

export function Layout() {
  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-white">
      <Sidebar />

      <main className="flex-1 flex justify-center pb-16 md:pb-0">
        <div className="w-full max-w-xl px-4 py-6 border-green-500">
          <Outlet />
        </div>
      </main>

      <BottomNav />
    </div>
  );
}
