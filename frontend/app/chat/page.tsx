import type { Metadata } from "next";
import Chat from "@/components/chat";

export const metadata: Metadata = {
  title: "Chat with Voyager | Start a Conversation",
  description:
    "Ask about custom CRMs, HRMS, billing systems, mobile apps, AI-integrated apps and websites. Get quick answers, then email Voyager for a personal reply within one working day.",
  alternates: {
    canonical: "/chat",
  },
  openGraph: {
    title: "Chat with Voyager | Start a Conversation",
    description:
      "Ask about custom CRMs, HRMS, billing systems, mobile apps, AI-integrated apps and websites. Get quick answers, then email Voyager for a personal reply within one working day.",
    url: "/chat",
  },
};

export default function ChatPage() {
  return (
    <main
      data-chat-page
      className="relative isolate h-dvh overflow-hidden px-page pb-4 pt-[calc(var(--nav-h)+12px)] md:pb-6 md:pt-[calc(var(--nav-h)+20px)]"
    >
      <div aria-hidden="true" className="vy-field vy-page-field -mx-(--page-x)">
        <div className="vy-blob b-blue vy-drift" />
        <div className="vy-blob b-soft vy-drift" />
        <div className="vy-blob b-core" />
      </div>

      <div className="mx-auto h-full w-full max-w-[1120px]">
        <Chat />
      </div>
    </main>
  );
}
