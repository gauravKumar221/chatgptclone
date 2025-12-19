import { AppSidebar } from '@/components/app-sidebar';
import { ChatInterface } from '@/components/chat-interface';

export default function Home() {
  return (
    <div className="flex h-screen">
      <AppSidebar />
      <ChatInterface />
    </div>
  );
}
