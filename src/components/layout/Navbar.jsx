import { Menu, Bell, Settings } from "lucide-react";
import { useAuthStore } from "../../store/authStore";

const Navbar = ({ toggleSidebar, isSidebarOpen }) => {
  const user = useAuthStore((state) => state.user);

  return (
    <header className="bg-white border-b border-grey-200 sticky top-0 z-30">
      <div className="flex items-center justify-between h-16 px-4 lg:px-6">
        {/* Left side - Menu button & Title */}
        <div className="flex items-center gap-4">
          {/* Mobile menu button */}
          <button
            onClick={toggleSidebar}
            className="lg:hidden p-2 text-grey-600 hover:text-grey-900 hover:bg-grey-100 rounded-lg transition-colors"
            aria-label="Toggle sidebar"
          >
            <Menu className="w-5 h-5" strokeWidth={2} />
          </button>

          {/* Page title - Mobile only */}
          <h1 className="lg:hidden text-base font-semibold text-grey-900">
            Dashboard
          </h1>
        </div>

        {/* Center - Title (Desktop only) */}
        <div className="hidden lg:block absolute">
          <h1 className="text-lg font-semibold text-grey-900">
            Welcome back, {user?.firstName || user?.username}!
          </h1>
        </div>

        {/* Right side - Actions & User */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* User info */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-gradient-to-br from-grey-800 to-grey-900 rounded-full flex items-center justify-center text-white font-medium shadow-sm">
              {user?.firstName?.[0] || user?.username?.[0] || "U"}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
