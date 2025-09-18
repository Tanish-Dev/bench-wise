import { Outlet, Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { 
  LayoutDashboard, 
  UserPlus, 
  Users, 
  BarChart3, 
  Search,
  Building2
} from "lucide-react";

const navigation = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "Add Employee", href: "/admin", icon: UserPlus },
  { name: "Manage Employees", href: "/manage", icon: Users },
  { name: "Analytics", href: "/analytics", icon: BarChart3 },
  { name: "Search", href: "/search", icon: Search },
];

export default function Layout() {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-dashboard-bg">
      {/* Header */}
      <header className="bg-white border-b border-border">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Building2 className="h-8 w-8 text-primary" />
              <h1 className="text-2xl font-bold text-foreground">
                Bench Management System
              </h1>
            </div>
            <div className="text-sm text-muted-foreground">
              Welcome, Admin
            </div>
          </div>
        </div>
      </header>

      <div className="lg:flex">
        {/* Sidebar Navigation */}
        <nav className="lg:w-64 bg-white border-r border-border">
          <div className="p-6">
            <div className="space-y-2">
              {navigation.map((item) => {
                const isActive = location.pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={cn(
                      "flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors",
                      isActive
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                    )}
                  >
                    <item.icon className="h-5 w-5" />
                    <span>{item.name}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}