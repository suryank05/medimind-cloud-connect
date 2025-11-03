import { Link, useLocation } from "react-router-dom";
import { Package, LayoutDashboard, Search, FolderOpen, Pill, Users } from "lucide-react";
import { cn } from "@/lib/utils";

const Menubar = () => {
  const location = useLocation();

  const menuItems = [
    {
      title: "Dashboard",
      icon: LayoutDashboard,
      path: "/dashboard",
    },
    {
      title: "Explore",
      icon: Search,
      path: "/dashboard/explore",
    },
    {
      title: "Manage Categories",
      icon: FolderOpen,
      path: "/dashboard/manage-category",
    },
    {
      title: "Manage Medicines",
      icon: Pill,
      path: "/dashboard/manage-items",
    },
    {
      title: "Manage Users",
      icon: Users,
      path: "/dashboard/manage-user",
    },
  ];

  return (
    <aside className="w-64 bg-card border-r border-border min-h-screen p-4">
      <div className="flex items-center gap-2 mb-8 px-2">
        <Package className="h-8 w-8 text-primary" />
        <h2 className="text-xl font-bold">Admin Panel</h2>
      </div>

      <nav className="space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;

          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "flex items-center gap-3 px-3 py-2 rounded-lg transition-colors",
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "text-foreground hover:bg-accent hover:text-accent-foreground"
              )}
            >
              <Icon className="h-5 w-5" />
              <span>{item.title}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
};

export default Menubar;
