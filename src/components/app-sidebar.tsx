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
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import {
  AppWindow,
  FilePenLine,
  FolderPlus,
  Image,
  LayoutGrid,
  Search,
} from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

const LogoIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 21C16.9706 21 21 16.9706 21 12C21 7.02944 16.9706 3 12 3C7.02944 3 3 7.02944 3 12C3 16.9706 7.02944 21 12 21Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M10.8802 7.30011L14.4402 5.52011C15.9042 4.78811 17.5922 6.13211 17.1602 7.72811L15.9602 12.0001" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M7.30021 10.8801L5.52021 14.4401C4.78821 15.9041 6.13221 17.5921 7.72821 17.1601L12.0002 15.9601" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M16.6998 13.1201L18.4798 9.56006C19.2118 8.09606 17.8678 6.40806 16.2718 6.84006L12.0008 8.04006" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M13.1198 16.7001L9.55979 18.4801C8.09579 19.2121 6.40779 17.8681 6.83979 16.2721L8.03979 12.0001" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
)


export function AppSidebar() {
  return (
    <Sidebar
      collapsible="icon"
      className="border-sidebar-border"
      defaultOpen={true}
    >
      <SidebarContent>
        <SidebarHeader className="h-14 flex items-center justify-between px-2">
            <Button variant="ghost" className="w-full justify-start gap-2 px-2" asChild>
                <a href="#">
                    <LogoIcon />
                    <span className="group-data-[collapsible=icon]:hidden font-semibold">Prompt Forge</span>
                </a>
            </Button>
            <SidebarTrigger />
        </SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton leftIcon={<FilePenLine />} tooltip="New Chat" variant="ghost">
              <span className="group-data-[collapsible=icon]:hidden">New chat</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton leftIcon={<Search />} tooltip="Search chats" variant="ghost">
              <span className="group-data-[collapsible=icon]:hidden">Search chats</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton leftIcon={<Image />} tooltip="Images" variant="ghost" isActive={true}>
              <span className="group-data-[collapsible=icon]:hidden">Images</span>
              <Badge variant="secondary" className="ml-auto group-data-[collapsible=icon]:hidden">NEW</Badge>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton leftIcon={<LayoutGrid />} tooltip="GPTs" variant="ghost">
              <span className="group-data-[collapsible=icon]:hidden">GPTs</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton leftIcon={<FolderPlus />} tooltip="Projects" variant="ghost">
              <span className="group-data-[collapsible=icon]:hidden">Projects</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarContent>

      <SidebarFooter>
        <SidebarSeparator />
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton>
              <Avatar className="size-7">
                <AvatarFallback>GK</AvatarFallback>
                <AvatarImage src="https://picsum.photos/seed/1/32/32" />
              </Avatar>
              <span className="group-data-[collapsible=icon]:hidden">Gaurav Kumar</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
