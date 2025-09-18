import React from 'react';
import { Link, useLocation, Outlet } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { LanguageSwitcher } from './LanguageSwitcher';
import { 
  Building2, 
  Home, 
  Settings, 
  Users, 
  Mail, 
  Share2, 
  LogOut,
  Shield,
  Info
} from 'lucide-react';

export const DashboardLayout: React.FC = () => {
  const { t } = useTranslation();
  const location = useLocation();
  const { user, logout, isAdmin, hasPermission } = useAuth();

  const isActive = (path: string) => location.pathname === path;

  const sidebarItems = [
    { path: '/dashboard', label: t('dashboard.overview'), icon: Home, show: isAdmin },
    { path: '/dashboard/information', label: 'Information', icon: Info, show: true },
    { path: '/dashboard/social', label: t('dashboard.socialAutomation'), icon: Share2, show: hasPermission('socialAutomation') },
    { path: '/dashboard/mail', label: t('dashboard.mailAgent'), icon: Mail, show: hasPermission('mailAgent') },
    { path: '/dashboard/admin', label: t('admin.title'), icon: Shield, show: isAdmin },
    { path: '/dashboard/settings', label: t('dashboard.settings'), icon: Settings, show: true },
  ].filter(item => item.show);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4">
          <div className="flex h-16 items-center justify-between">
            <Link to="/dashboard" className="flex items-center space-x-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-primary">
                <Building2 className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold text-foreground">BusinessPro</span>
            </Link>

            <div className="flex items-center space-x-4">
              <span className="text-sm text-muted-foreground hidden sm:inline">
                Welcome, {user?.name}
              </span>
              <LanguageSwitcher />
              <Button
                variant="ghost"
                size="sm"
                onClick={logout}
                className="h-9"
              >
                <LogOut className="h-4 w-4 mr-2" />
                {t('auth.logout')}
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 min-h-[calc(100vh-4rem)] border-r bg-card">
          <nav className="p-4 space-y-2">
            {sidebarItems.map((item) => (
              <Button
                key={item.path}
                variant={isActive(item.path) ? "default" : "ghost"}
                className="w-full justify-start h-10"
                asChild
              >
                <Link to={item.path}>
                  <item.icon className="h-4 w-4 mr-3" />
                  {item.label}
                </Link>
              </Button>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};