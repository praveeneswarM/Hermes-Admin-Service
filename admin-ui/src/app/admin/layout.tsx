'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { 
  Breadcrumb, 
  BreadcrumbItem, 
  BreadcrumbLink, 
  BreadcrumbList, 
  BreadcrumbPage, 
  BreadcrumbSeparator 
} from '@/components/ui/breadcrumb';
import { 
  APP_NAME, 
  SIDEBAR_NAV_ITEMS, 
  ROUTES 
} from '@/constants';
import { Menu, Shield, ChevronRight, User } from 'lucide-react';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  // Auto close mobile drawer on route navigation transitions
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const getBreadcrumbs = () => {
    const parts = pathname.split('/').filter(Boolean);
    const breadcrumbs = [];
    
    breadcrumbs.push({ label: 'Home', href: ROUTES.DASHBOARD });

    let runningPath = '';
    parts.forEach((part, index) => {
      if (part === 'admin') return;
      
      runningPath += `/admin/${part}`;
      
      let label = part.charAt(0).toUpperCase() + part.slice(1);
      if (part === 'insurances') label = 'Insurance Requests';
      if (part === 'policies') label = 'Policy Management';
      if (part === 'create') label = 'Create Policy';
      if (index === parts.length - 1 && parts[index - 1] === 'insurances') {
        label = `Request Details`;
      }
      if (index === parts.length - 1 && parts[index - 1] === 'policies' && part !== 'create') {
        label = `Edit Policy`;
      }
      
      breadcrumbs.push({
        label,
        href: runningPath,
        isCurrent: index === parts.length - 1
      });
    });

    return breadcrumbs;
  };

  const navItems = SIDEBAR_NAV_ITEMS;

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-slate-950 text-slate-200 border-r border-slate-900">
      {/* Brand Header */}
      <div className="flex items-center gap-2.5 h-16 px-6 border-b border-slate-900 bg-slate-950">
        <div className="rounded-lg bg-primary p-1.5 text-primary-foreground shadow-inner">
          <Shield className="h-5 w-5" />
        </div>
        <span className="font-extrabold tracking-wider text-base text-white">{APP_NAME}</span>
      </div>

      {/* Nav List */}
      <div className="flex-1 py-6 px-4 space-y-1.5 overflow-y-auto">
        {navItems.map((item, index) => {
          const Icon = item.icon;
          const isActive = pathname === item.href || (item.href !== ROUTES.DASHBOARD && pathname.startsWith(item.href));
          return (
            <Link
              key={index}
              href={item.href}
              className={`flex items-center gap-3 px-4 h-10 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all duration-200 ${
                isActive
                  ? 'bg-primary text-primary-foreground shadow-md shadow-primary/20'
                  : 'text-slate-400 hover:text-white hover:bg-slate-900/60'
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" />
              {item.title}
            </Link>
          );
        })}
      </div>

      {/* User Footer profile (No Auth logic, accessed via Hermes Auth Service SSO) */}
      <div className="p-4 border-t border-slate-900 bg-slate-950/40">
        <div className="flex items-center gap-3 h-12 px-3 text-slate-300 rounded-lg">
          <Avatar className="h-8 w-8 border border-slate-800">
            <AvatarFallback className="bg-primary/20 text-primary font-bold text-xs">
              AD
            </AvatarFallback>
          </Avatar>
          <div className="flex flex-col truncate flex-1">
            <span className="text-xs font-semibold truncate text-white">Admin Session</span>
            <span className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold">SSO Authenticated</span>
          </div>
        </div>
      </div>
    </div>
  );

  const breadcrumbs = getBreadcrumbs();

  return (
    <div className="flex min-h-screen bg-background">
      {/* Desktop Sidebar Layout */}
      <aside className="hidden md:flex flex-col w-[260px] fixed inset-y-0 z-20">
        <SidebarContent />
      </aside>

      {/* Main Panel Content Container */}
      <div className="flex-1 flex flex-col md:pl-[260px]">
        {/* Top Header Navigation */}
        <header className="flex items-center justify-between h-16 px-4 md:px-8 border-b bg-card/65 backdrop-blur-md sticky top-0 z-10">
          <div className="flex items-center gap-3">
            {/* Mobile Sheet Trigger */}
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden border rounded-lg h-9 w-9">
                  <Menu className="h-4 w-4" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="p-0 w-[260px] border-none bg-slate-950">
                <SidebarContent />
              </SheetContent>
            </Sheet>

            {/* Breadcrumb System */}
            <div className="hidden sm:block">
              <Breadcrumb>
                <BreadcrumbList className="flex items-center text-xs font-medium">
                  {breadcrumbs.map((crumb, idx) => (
                    <React.Fragment key={idx}>
                      <BreadcrumbItem>
                        {crumb.isCurrent ? (
                          <BreadcrumbPage className="font-bold text-foreground">{crumb.label}</BreadcrumbPage>
                        ) : (
                          <BreadcrumbLink asChild>
                            <Link href={crumb.href} className="text-muted-foreground hover:text-foreground transition-colors">
                              {crumb.label}
                            </Link>
                          </BreadcrumbLink>
                        )}
                      </BreadcrumbItem>
                      {idx < breadcrumbs.length - 1 && (
                        <BreadcrumbSeparator className="text-muted-foreground/50">
                          <ChevronRight className="h-3 w-3" />
                        </BreadcrumbSeparator>
                      )}
                    </React.Fragment>
                  ))}
                </BreadcrumbList>
              </Breadcrumb>
            </div>
          </div>
        </header>

        {/* Dynamic page main content */}
        <main className="flex-1 p-4 md:p-8 space-y-6">
          {children}
        </main>
      </div>
    </div>
  );
}
