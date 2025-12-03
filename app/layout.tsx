import "./globals.css";
import { SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/navigation/app-sidebar";
import Topbar from "@/components/navigation/Topbar";

export default function RootLayout({ children }) {
  return (
    <SidebarProvider>
      <html lang="en">
        <body className="flex h-screen bg-gray-100">
          <AppSidebar />
          <div className="flex flex-col flex-1">
            <Topbar />
            <main className="p-6 overflow-y-auto">{children}</main>
          </div>
        </body>
      </html>
    </SidebarProvider>
  );
}
