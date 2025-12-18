
import { AppSidebar } from '@/components/app-sidebar';
import { ChatInterface } from '@/components/chat-interface';
import { SidebarInset } from '@/components/ui/sidebar';

export default function Home() {
  return (
    <div className="flex">
      <AppSidebar defaultOpen={true}/>
      <SidebarInset>
        <ChatInterface />
      </SidebarInset>
    </div>
  );
}
