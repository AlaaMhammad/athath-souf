import { useEffect } from "react";
import { Outlet, useNavigate, useLocation, Link } from "react-router";
import { Home, Calendar, CalendarCheck, User } from "lucide-react";
import { isAuthenticated, getCurrentUser } from "./utils/auth";

export function Root() {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (!isAuthenticated()) {
      navigate("/app/login");
    } else {
      // Update demo account data if needed
      const user = getCurrentUser();
      if (user && (user.email === "demo@athathsouf.shop" || user.email === "demo@athathsouf.com")) {
        // Check if user data needs updating
        if (user.name !== "عبدالله الشمري" || !user.picture || user.email === "demo@athathsouf.com") {
          const updatedUser = {
            email: "demo@athathsouf.shop",
            password: "123456",
            name: "عبدالله الشمري",
            phone: "+966501234567",
            picture: "https://images.unsplash.com/photo-1765366574945-e2f1b4b1a5b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBzYXVkaSUyMG1hbnxlbnwxfHx8fDE3NjkzNTIxODN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
          };
          localStorage.setItem("user", JSON.stringify(updatedUser));
          window.location.reload();
        }
      }
    }
  }, [navigate]);

  if (!isAuthenticated()) {
    return null;
  }

  const navItems = [
    { path: "/app/home", icon: Home, label: "الرئيسية" },
    { path: "/app/booking", icon: Calendar, label: "حجز" },
    { path: "/app/my-bookings", icon: CalendarCheck, label: "حجوزاتي" },
    { path: "/app/profile", icon: User, label: "حسابي" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <Outlet />
      
      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-50">
        <div className="max-w-md mx-auto px-2">
          <div className="flex justify-around items-center h-16">
            {navItems.map(({ path, icon: Icon, label }) => {
              const isActive = location.pathname === path;
              return (
                <Link
                  key={path}
                  to={path}
                  className={`flex flex-col items-center justify-center gap-1 px-3 py-2 rounded-lg transition-all flex-1 ${
                    isActive
                      ? "text-blue-600"
                      : "text-gray-500 hover:text-gray-700"
                  }`}
                >
                  <Icon className={`w-6 h-6 ${isActive ? "scale-110" : ""}`} />
                  <span className="text-xs font-medium">{label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </nav>
    </div>
  );
}