"use client";

import * as React from "react";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar";
import Link from "next/link";
import { LayoutDashboard, PieChart } from "lucide-react";
import { usePathname } from "next/navigation";

const adminRoutes = [
  {
    title: "Dashboard",
    url: "/dashboard",
    item: [
      {
        title: "Dashboard",
        url: "/dashboard",
        icon: LayoutDashboard,
      },
      {
        title: "Report",
        url: "/dashboard/report",
        icon: PieChart,
      }
    ]
  }
];

export function AppSidebar({
  ...props
}: {
  user: { role: string } & React.ComponentProps<typeof Sidebar>;
}) {
  const pathname = usePathname();

  return (
    <Sidebar {...props}>
      <SidebarHeader className="border-b">
        <div className="p-2 pb-4 font-bold">
          <Link href="/">Zuvior</Link>
        </div>
      </SidebarHeader>
      <SidebarContent>
        {/* We create a SidebarGroup for each parent. */}
        {adminRoutes.map((item) => (
          <SidebarGroup key={item.title}>
            <SidebarGroupLabel>{item.title}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {item.item.map((menuItem) => {
                  const Icon = menuItem.icon;
                  const isActive = pathname === menuItem.url;
                  return (
                    <SidebarMenuItem key={menuItem.title}>
                      <SidebarMenuButton asChild isActive={isActive}>
                        <Link href={menuItem.url}>
                          {Icon && <Icon className="h-4 w-4" />}
                          <span>{menuItem.title}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  );
}
