'use client';

import { usePathname } from 'next/navigation';
import ViniyogChatbot from './ViniyogChatbot';

export default function ConditionalChatbot() {
  const pathname = usePathname();
  
  // Don't show chatbot on viniyogai and tools pages (they have their own AI interface)
  const hideChatbotRoutes = ['/viniyogai', '/tools'];
  
  if (hideChatbotRoutes.includes(pathname)) {
    return null;
  }
  
  return <ViniyogChatbot />;
}
