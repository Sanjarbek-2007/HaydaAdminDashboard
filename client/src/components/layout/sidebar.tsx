import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import { useAuth } from "@/hooks/use-auth";
import { useTranslation } from "react-i18next";
import { Car, Users, BarChart3, User, LogOut } from "lucide-react";

interface SidebarProps {
  isMobile?: boolean;
  onClose?: () => void;
}

export function Sidebar({ isMobile = false, onClose }: SidebarProps) {
  const [location, setLocation] = useLocation();
  const { logout } = useAuth();
  const { t } = useTranslation();

  const navigation = [
    {
      name: t('allCars'),
      href: '/dashboard/cars',
      icon: Car,
      testId: 'nav-cars',
    },
    {
      name: t('allUsers'),
      href: '/dashboard/users',
      icon: Users,
      testId: 'nav-users',
    },
    {
      name: t('reports'),
      href: '/dashboard/reports',
      icon: BarChart3,
      testId: 'nav-reports',
    },
    {
      name: t('profile'),
      href: '/dashboard/profile',
      icon: User,
      testId: 'nav-profile',
    },
  ];

  const handleNavigation = (href: string) => {
    setLocation(href);
    if (isMobile && onClose) {
      onClose();
    }
  };

  const handleLogout = async () => {
    await logout();
    setLocation('/login');
  };

  return (
    <aside className={`bg-white shadow-lg flex-shrink-0 ${isMobile ? 'w-64' : 'w-64 hidden md:block'}`}>
      <div className="p-6 border-b">
        <h2 className="text-xl font-bold text-slate-800" data-testid="text-admin-panel">
          {t('adminPanel')}
        </h2>
      </div>
      
      <nav className="p-4">
        <ul className="space-y-2">
          {navigation.map((item) => {
            const Icon = item.icon;
            const isActive = location === item.href;
            
            return (
              <li key={item.name}>
                <Button
                  variant="ghost"
                  className={`w-full justify-start ${
                    isActive
                      ? 'bg-blue-50 text-blue-600 font-medium'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                  onClick={() => handleNavigation(item.href)}
                  data-testid={item.testId}
                >
                  <Icon className="mr-3 h-4 w-4" />
                  {item.name}
                </Button>
              </li>
            );
          })}
        </ul>
      </nav>
      
      <div className="absolute bottom-0 w-64 p-4 border-t">
        <Button
          variant="ghost"
          className="w-full justify-start text-red-600 hover:bg-red-50"
          onClick={handleLogout}
          data-testid="button-logout"
        >
          <LogOut className="mr-3 h-4 w-4" />
          {t('logout')}
        </Button>
      </div>
    </aside>
  );
}
