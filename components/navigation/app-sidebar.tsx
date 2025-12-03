"use client";

import {
  Factory,
  Boxes,
  ClipboardCheck,
  Thermometer,
  Package,
  FileText,
  Truck,
  Users,
  Shield,
  BarChart3,
  LayoutDashboard,
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";

const appMenu = [
  { title: "Dashboard", url: "/", icon: LayoutDashboard },
  { title: "Suppliers", url: "/suppliers", icon: Factory },
  { title: "Products", url: "/products", icon: Boxes },
  { title: "Batches", url: "/batches", icon: ClipboardCheck },
  { title: "QC Inspection", url: "/qc", icon: Thermometer },
  { title: "Inventory", url: "/inventory", icon: Package },
  { title: "Export Orders", url: "/orders", icon: FileText },
  { title: "Shipments", url: "/shipments", icon: Truck },
];

const adminMenu = [
  { title: "Users", url: "/users", icon: Users },
  { title: "Roles", url: "/roles", icon: Shield },
  { title: "Reports", url: "/reports", icon: BarChart3 },
];

export function AppSidebar() {
  const { state } = useSidebar();

  return (
    <Sidebar collapsible="icon">
      <SidebarContent>
        {/* MAIN NAVIGATION */}
        <SidebarGroup>
          <SidebarGroupLabel className={state === "collapsed" ? "hidden" : ""}>
            Operations
          </SidebarGroupLabel>

          <SidebarGroupContent>
            <SidebarMenu>
              {appMenu.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild tooltip={item.title}>
                    <a href={item.url}>
                      <item.icon className="h-4 w-4" />
                      <span className={state === "collapsed" ? "hidden" : ""}>
                        {item.title}
                      </span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* ADMIN SECTION */}
        <SidebarGroup>
          <SidebarGroupLabel className={state === "collapsed" ? "hidden" : ""}>
            Management
          </SidebarGroupLabel>

          <SidebarGroupContent>
            <SidebarMenu>
              {adminMenu.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild tooltip={item.title}>
                    <a href={item.url}>
                      <item.icon className="h-4 w-4" />
                      <span className={state === "collapsed" ? "hidden" : ""}>
                        {item.title}
                      </span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
