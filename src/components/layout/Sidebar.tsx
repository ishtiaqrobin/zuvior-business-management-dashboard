"use client";

import * as React from "react";
import {
    Sidebar as SidebarPrimitive,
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
import { usePathname } from "next/navigation";
import logo from "@/assets/images/logo.webp";
import Image from "next/image";
import { LayoutDashboard, PieChart } from "lucide-react";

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

export function DashboardSidebar(props: React.ComponentProps<typeof SidebarPrimitive>) {

    const pathname = usePathname();

    return (
        <SidebarPrimitive {...props}>
            <SidebarHeader className="border-b">
                <div className="px-4 py-2 font-bold">
                    <Link href="/" className="flex items-center gap-2">
                        <Image
                            src={logo}
                            className="max-h-10 dark:invert"
                            alt="Zuvior"
                            width={32}
                            height={32}
                        />
                        <span className="text-lg font-bold tracking-tighter">
                            Zuvior
                        </span>
                    </Link>
                </div>
            </SidebarHeader>

            <SidebarContent>
                {adminRoutes.map((group) => (
                    <SidebarGroup key={group.title}>
                        <SidebarGroupLabel>{group.title}</SidebarGroupLabel>
                        <SidebarGroupContent>
                            <SidebarMenu>
                                {group.item.map((item) => {
                                    const Icon = item.icon;
                                    const isActive = pathname === item.url;
                                    return (
                                        <SidebarMenuItem key={item.title}>
                                            <SidebarMenuButton asChild isActive={isActive}>
                                                <Link href={item.url} className="flex items-center gap-2">
                                                    {Icon && <Icon className="h-4 w-4" />}
                                                    <span>{item.title}</span>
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
        </SidebarPrimitive>
    );
}

