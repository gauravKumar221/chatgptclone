import { ChatInterface } from '@/components/chat-interface';
import { AppSidebar } from '@/components/app-sidebar';
import { SidebarInset } from '@/components/ui/sidebar';

export default function Home() {
  return (
    <>
      <AppSidebar />
      <SidebarInset>
        <ChatInterface />
      </SidebarInset>
    </>
  );
}
