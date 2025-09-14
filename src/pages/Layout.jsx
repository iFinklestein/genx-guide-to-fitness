
import React from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { 
  LayoutDashboard, 
  Dumbbell, 
  Target, 
  TrendingUp, 
  Settings,
  Zap
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarProvider,
} from "@/components/ui/sidebar";

const navigationItems = [
  {
    title: "Dashboard",
    url: createPageUrl("Dashboard"),
    icon: LayoutDashboard,
  },
  {
    title: "Workouts",
    url: createPageUrl("Workouts"),
    icon: Dumbbell,
  },
  {
    title: "Habits",
    url: createPageUrl("Habits"),
    icon: Target,
  },
  {
    title: "Progress",
    url: createPageUrl("Progress"),
    icon: TrendingUp,
  },
  {
    title: "Settings",
    url: createPageUrl("Settings"),
    icon: Settings,
  },
];

export default function Layout({ children, currentPageName }) {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100">
      <style>
        {`
          :root {
            --background: 15 23 42;
            --foreground: 248 250 252;
            --card: 15 23 42;
            --card-foreground: 248 250 252;
            --popover: 15 23 42;
            --popover-foreground: 248 250 252;
            --primary: 59 130 246;
            --primary-foreground: 248 250 252;
            --secondary: 30 41 59;
            --secondary-foreground: 248 250 252;
            --muted: 30 41 59;
            --muted-foreground: 148 163 184;
            --accent: 30 41 59;
            --accent-foreground: 248 250 252;
            --destructive: 239 68 68;
            --destructive-foreground: 248 250 252;
            --border: 30 41 59;
            --input: 30 41 59;
            --ring: 59 130 246;
          }
        `}
      </style>
      <SidebarProvider>
        <div className="min-h-screen flex w-full bg-gray-900">
          <Sidebar className="border-r border-gray-800 bg-gray-900">
            <SidebarHeader className="border-b border-gray-800 p-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                  <Zap className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="font-bold text-xl text-gray-100">GenX Fit</h2>
                  <p className="text-xs text-gray-400">No excuses, just results</p>
                </div>
              </div>
            </SidebarHeader>
            
            <SidebarContent className="p-2">
              <SidebarGroup>
                <SidebarGroupContent>
                  <SidebarMenu>
                    {navigationItems.map((item) => (
                      <SidebarMenuItem key={item.title}>
                        <SidebarMenuButton 
                          asChild 
                          className={`hover:bg-gray-800 hover:text-blue-400 transition-colors duration-200 rounded-lg mb-1 text-gray-300 ${
                            location.pathname === item.url ? 'bg-gray-800 text-blue-400' : ''
                          }`}
                        >
                          <Link to={item.url} className="flex items-center gap-3 px-3 py-2">
                            <item.icon className="w-5 h-5" />
                            <span className="font-medium">{item.title}</span>
                          </Link>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    ))}
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
            </SidebarContent>
          </Sidebar>

          <main className="flex-1 overflow-auto bg-gray-900">
            {children}
          </main>
        </div>
      </SidebarProvider>
    </div>
  );
}
