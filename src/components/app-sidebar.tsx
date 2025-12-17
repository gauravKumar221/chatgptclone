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
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  useSidebar,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import {
  Home,
  Library,
  MessageSquare,
  Search,
  Settings,
  User,
  Projector,
  BotMessageSquare,
  ChevronDown
} from 'lucide-react';
import { Button } from './ui/button';

const chatHistory = [
  'Create register JSON',
  'Frontend developer role me...',
  'Social media branding design',
  'Shorten introduction letter',
  'Next.js installation guide',
  'Email for job application',
  'Period late hone par tips',
];

export function AppSidebar() {
  const { setOpenMobile } = useSidebar();
  return (
    <Sidebar
      collapsible="icon"
      className="border-sidebar-border"
      defaultOpen={true}
    >
      <SidebarContent>
        <SidebarHeader className="h-14 flex items-center justify-between px-2">
            <Button variant="ghost" className="w-full justify-start gap-2">
                <MessageSquare className="size-5" />
                <span className="group-data-[collapsible=icon]:hidden">New Chat</span>
            </Button>
            <SidebarTrigger />
        </SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton leftIcon={<Search />} tooltip="Search chats">
              <span className="group-data-[collapsible=icon]:hidden">Search chats</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton leftIcon={<Library />} tooltip="Library">
              <span className="group-data-[collapsible=icon]:hidden">Library</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton leftIcon={<BotMessageSquare />} tooltip="GPTs">
                <span className="group-data-[collapsible=icon]:hidden">GPTs</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton leftIcon={<Projector />} tooltip="Projects">
                <span className="group-data-[collapsible=icon]:hidden">Projects</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>

        <SidebarGroup className="mt-4 group-data-[collapsible=icon]:hidden">
            <SidebarGroupLabel className='flex items-center'>
                <span>Your chats</span>
            </SidebarGroupLabel>
            <SidebarGroupContent>
                <SidebarMenu>
                    {chatHistory.map((chat, index) => (
                         <SidebarMenuItem key={index}>
                            <SidebarMenuButton variant="ghost" className="h-8">
                                {chat}
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                    ))}
                </SidebarMenu>
            </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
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
