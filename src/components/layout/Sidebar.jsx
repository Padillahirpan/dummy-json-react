import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { Home, Package, LogOut, X, Layers } from "lucide-react";
import { useAuthStore } from "../../store/authStore";

const Sidebar = ({ isOpen, setIsOpen }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const logout = useAuthStore((state) => state.logout);

  const menuItems = [
    { path: "/", icon: Home, label: "Home" },
    { path: "/products", icon: Package, label: "Products" },
  ];

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden animate-fade-in"
          onClick={() => setIsOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar - Fixed height container */}
      <aside
        className={`
          fixed lg:sticky top-0 inset-y-0 left-0 z-50
          w-64 flex-shrink-0 h-screen
          bg-white border-r border-grey-200
          transform transition-transform duration-200 ease-in-out
          ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
          flex flex-col
        `}
      >
        {/* Logo/Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-grey-200 flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-grey-900 rounded-lg flex items-center justify-center">
              <Layers className="w-5 h-5 text-white" strokeWidth={2} />
            </div>
            <h1 className="text-lg font-semibold text-grey-900">Dashboard</h1>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="lg:hidden p-1.5 text-grey-500 hover:text-grey-700 hover:bg-grey-100 rounded-md transition-colors"
            aria-label="Close sidebar"
          >
            <X className="w-5 h-5" strokeWidth={2} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
          <p className="px-3 mb-2 text-xs font-semibold text-grey-500 uppercase tracking-wider">
            Menu
          </p>
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              location.pathname === item.path ||
              (item.path !== "/" && location.pathname.startsWith(item.path));

            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={`
                  flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200
                  ${
                    isActive
                      ? "bg-grey-900 text-white shadow-sm hover:text-grey-100"
                      : "text-grey-700 hover:bg-grey-100 hover:text-grey-900"
                  }
                `}
              >
                <Icon className="w-4 h-4" strokeWidth={2} />
                <span>{item.label}</span>
                {isActive && (
                  <div className="ml-auto w-1.5 h-1.5 bg-white rounded-full" />
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* User Info & Logout */}
        <div className="p-4 border-t border-grey-200 space-y-2 flex-shrink-0">
          <div className="px-3 py-2 bg-grey-50 rounded-lg">
            <p className="text-xs text-grey-600">Logged in as</p>
            <p className="text-sm font-medium text-grey-900 truncate">
              {useAuthStore.getState().user?.username || "User"}
            </p>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-grey-700 hover:bg-red-50 hover:text-red-600 transition-colors"
          >
            <LogOut className="w-4 h-4" strokeWidth={2} />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
