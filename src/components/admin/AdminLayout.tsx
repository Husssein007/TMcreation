import { Navigate, Outlet, Link, useLocation } from "react-router-dom";
import { useAdminAuth } from "@/context/AdminAuthContext";
import { Home, Layers, LogOut, ChevronLeft, Star } from "lucide-react";
import logoGreen from "@/assets/logos/tm-logo-green.png";

const navItems = [
  { label: "Home Page", path: "/admin/home", icon: Home },
  { label: "Featured Products", path: "/admin/featured-products", icon: Star },
  { label: "Collections", path: "/admin/collections", icon: Layers },
];

const AdminLayout = () => {
  const { isAuthenticated, logout } = useAdminAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/admin" replace />;
  }

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside className="w-64 bg-card border-r border-border flex flex-col fixed inset-y-0 left-0 z-40">
        {/* Logo */}
        <div className="p-6 border-b border-border">
          <div className="flex items-center gap-3">
            <img 
              src={logoGreen} 
              alt="TM" 
              className="h-9 w-9 rounded-full object-cover transition-transform duration-300 hover:scale-110 shadow-md" 
            />
            <div>
              <p className="font-display text-base text-foreground">TM Creation</p>
              <p className="font-body text-[9px] tracking-[0.2em] uppercase text-muted-foreground">Admin Portal</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => {
            const isActive = location.pathname.startsWith(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-sm font-body text-sm transition-all duration-200 ${
                  isActive
                    ? "bg-accent/10 text-accent border-l-2 border-accent"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                }`}
              >
                <item.icon size={16} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Bottom Actions */}
        <div className="p-4 border-t border-border space-y-1">
          <Link
            to="/"
            className="flex items-center gap-3 px-4 py-3 rounded-sm font-body text-sm text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-all duration-200"
          >
            <ChevronLeft size={16} />
            Back to Site
          </Link>
          <button
            onClick={logout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-sm font-body text-sm text-muted-foreground hover:text-red-400 hover:bg-red-500/5 transition-all duration-200"
          >
            <LogOut size={16} />
            Sign Out
          </button>

        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;
