import {
  LayoutDashboard,
  School,
  User,
  ClipboardCheck,
  MessageSquare,
} from "lucide-react";
import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { DashboardUIProvider } from "./provider";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <DashboardUIProvider>
      <header className="sticky top-0 z-10 flex h-16 items-center justify-end border-b bg-background/80 px-4 backdrop-blur-sm sm:px-6">
        <Avatar>
          <AvatarImage src="https://picsum.photos/seed/avatar/100/100" />
          <AvatarFallback>U</AvatarFallback>
        </Avatar>
      </header>
      <div className="p-4 sm:p-6">{children}</div>
    </DashboardUIProvider>
  );
}
