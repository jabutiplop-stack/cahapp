import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { LanguageSwitcher } from './LanguageSwitcher';
import { useAuth } from '@/contexts/AuthContext';
import { Building2 } from 'lucide-react';

export const Navigation: React.FC = () => {
  const { t } = useTranslation();
  const location = useLocation();
  const { isAuthenticated, logout } = useAuth();

  const isActive = (path: string) => location.pathname === path;

  const navLinks = [
    { path: '/', label: t('nav.home') },
    { path: '/about', label: t('nav.about') },
    { path: '/contact', label: t('nav.contact') },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-primary">
              <Building2 className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold text-foreground">BusinessPro</span>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => (
              <Button
                key={link.path}
                variant={isActive(link.path) ? "default" : "ghost"}
                asChild
                className="h-9"
              >
                <Link to={link.path}>{link.label}</Link>
              </Button>
            ))}
          </div>

          {/* Right Section */}
          <div className="flex items-center space-x-2">
            <LanguageSwitcher />
            {isAuthenticated ? (
              <Button
                variant="outline"
                onClick={logout}
                className="h-9"
              >
                {t('nav.logout')}
              </Button>
            ) : (
              <Button asChild className="h-9">
                <Link to="/login">{t('nav.customerPanel')}</Link>
              </Button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};