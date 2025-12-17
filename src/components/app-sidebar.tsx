'use client';

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from '@/components/ui/avatar';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarTrigger,
  SidebarMenuButton
} from '@/components/ui/sidebar';
import {
  Home,
  Users,
  Folder,
  Calendar,
  BarChart2,
  Inbox
} from 'lucide-react';
import { Button } from './ui/button';

const LogoIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2L2 7l10 5 10-5-10-5z" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M2 17l10 5 10-5" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M2 12l10 5 10-5" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)

export function AppSidebar() {
  return (
    <Sidebar
      collapsible="icon"
      className="border-sidebar-border"
      defaultOpen={true}
    >
      <SidebarContent asChild>
        <div className="flex h-full flex-col items-center">

        <SidebarHeader className="h-14 flex items-center justify-center p-2">
            <Button variant="ghost" className="p-2" asChild>
                <a href="#">
                    <LogoIcon />
                </a>
            </Button>
        </SidebarHeader>
        <SidebarMenu className="flex-1 w-full px-2 space-y-2 mt-6">
          <SidebarMenuItem>
            <SidebarMenuButton tooltip="Home" isActive={true} className="w-full !h-auto p-3 flex justify-center rounded-lg bg-indigo-50 text-indigo-600 hover:bg-indigo-100">
              <Home className="h-6 w-6" />
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton tooltip="Users" className="w-full !h-auto p-3 flex justify-center rounded-lg text-gray-500 hover:bg-gray-50">
               <Users className="h-6 w-6" />
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton tooltip="Projects" className="w-full !h-auto p-3 flex justify-center rounded-lg text-gray-500 hover:bg-gray-50">
              <Folder className="h-6 w-6" />
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton tooltip="Calendar" className="w-full !h-auto p-3 flex justify-center rounded-lg text-gray-500 hover:bg-gray-50">
              <Calendar className="h-6 w-6" />
            </SidebarMenuButton>
          </SidebarMenuItem>
           <SidebarMenuItem>
            <SidebarMenuButton tooltip="Analytics" className="w-full !h-auto p-3 flex justify-center rounded-lg text-gray-500 hover:bg-gray-50">
              <BarChart2 className="h-6 w-6" />
            </SidebarMenuButton>
          </SidebarMenuItem>
           <SidebarMenuItem>
            <SidebarMenuButton tooltip="Inbox" className="w-full !h-auto p-3 flex justify-center rounded-lg text-gray-500 hover:bg-gray-50">
              <Inbox className="h-6 w-6" />
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
        </div>

      </SidebarContent>

      <SidebarFooter className="mt-auto pb-4 flex justify-center">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton className="!p-0">
              <Avatar className="size-12">
                <AvatarFallback>GK</AvatarFallback>
                <AvatarImage src="https://picsum.photos/seed/1/48/48" />
              </Avatar>
              <span className="group-data-[collapsible=icon]:hidden">Gaurav Kumar</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
