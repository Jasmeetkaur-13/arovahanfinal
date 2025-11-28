"use client"

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarInset,
} from "@/components/ui/sidebar";
import {
  LayoutGrid,
  Users,
  CalendarCheck,
  ShieldAlert,
  FileText,
  Bookmark,
  MapPin,
  Wrench,
  Megaphone,
  Building2,
  UserCheck,
  Car,
  Settings,
} from "lucide-react";
import { AppLogo } from "./icons";
import { AppHeader } from "./app-header";

const menuItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutGrid },
  { href: "/customers", label: "Customers", icon: Users },
  { href: "/services/appointments", label: "Appointments", icon: CalendarCheck },
  { href: "/services/emergency", label: "Emergency Services", icon: ShieldAlert },
  { href: "/reports/invoices", label: "Invoice Report", icon: FileText },
];

const masterItems = [
    { href: "/master/plans", label: "Plan Management", icon: Bookmark },
    { href: "/master/pincodes", label: "Global Pincode", icon: MapPin },
    { href: "/master/emergency-services", label: "Emergency Service", icon: Wrench },
    { href: "/master/advertisements", label: "Advertisement", icon: Megaphone },
    { href: "/master/societies", label: "Society", icon: Building2 },
    { href: "/master/riders", label: "Rider", icon: UserCheck },
    { href: "/master/rider-vehicles", label: "Rider Vehicle", icon: Car },
]

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
            <div className="flex items-center gap-2.5 p-2">
                <AppLogo className="w-8 h-8 text-sidebar-primary" />
                <div className="text-lg font-bold text-sidebar-primary tracking-tight group-data-[collapsible=icon]:hidden">
                    Arovahan Pro
                </div>
            </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {menuItems.map((item) => (
              <SidebarMenuItem key={item.href}>
                <SidebarMenuButton
                  asChild
                  isActive={pathname.startsWith(item.href)}
                  tooltip={item.label}
                >
                  <Link href={item.href}>
                    <item.icon />
                    <span>{item.label}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
            <SidebarGroup>
                <SidebarGroupLabel>Master</SidebarGroupLabel>
                <SidebarGroupContent>
                    {masterItems.map((item) => (
                         <SidebarMenuItem key={item.href}>
                            <SidebarMenuButton
                            asChild
                            isActive={pathname.startsWith(item.href)}
                            tooltip={item.label}
                            >
                            <Link href={item.href}>
                                <item.icon />
                                <span>{item.label}</span>
                            </Link>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                    ))}
                </SidebarGroupContent>
            </SidebarGroup>
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter>
            <SidebarMenu>
                <SidebarMenuItem>
                    <SidebarMenuButton
                    asChild
                    isActive={pathname.startsWith('/settings')}
                    tooltip="Settings"
                    >
                    <Link href="/settings">
                        <Settings />
                        <span>Settings</span>
                    </Link>
                    </SidebarMenuButton>
                </SidebarMenuItem>
            </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <AppHeader />
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
