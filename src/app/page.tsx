"use client"
import { AppSidebar } from "@/components/app-sidebar";
import { ChatInterface } from "@/components/chat-interface";

export default function Home() {
  return (
    <>
      <AppSidebar />
      <ChatInterface />
    </>
  );
}
