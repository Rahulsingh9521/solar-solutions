import { Sidebar, SidebarContent, SidebarHeader, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { LayoutDashboard, Users, Phone, FolderOpen, MessageSquare, Award, Settings, LogOut } from "lucide-react";
import { Link, useLocation } from "wouter";
import { siteConfig } from "@/config/site";
import { useAppSelector } from "@/store/hooks";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();

  const menuItems = [
    { icon: LayoutDashboard, label: "Dashboard", href: "/admin/dashboard" },
    { icon: Users, label: "Leads", href: "/admin/leads" },
    { icon: Phone, label: "Contact Details", href: "/admin/contact" },
    { icon: FolderOpen, label: "Projects", href: "/admin/projects" },
    { icon: MessageSquare, label: "Testimonials", href: "/admin/testimonials" },
    { icon: Award, label: "Certifications", href: "/admin/certifications" },
    { icon: Settings, label: "Settings", href: "/admin/settings" },
  ];

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-muted/20">
        <Sidebar className="border-r border-border bg-card">
          <SidebarHeader className="border-b border-border p-4">
            <Link href="/">
              <h2 className="text-xl font-bold font-display text-primary flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity">
                <span className="text-secondary">Solar</span>Connect
              </h2>
            </Link>
          </SidebarHeader>
          <SidebarContent className="p-4">
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.href}>
                  <Link href={item.href}>
                    <SidebarMenuButton 
                      isActive={location === item.href}
                      className="w-full justify-start gap-3 h-10 px-4 mb-1"
                      tooltip={item.label}
                    >
                      <item.icon className="h-5 w-5" />
                      <span>{item.label}</span>
                    </SidebarMenuButton>
                  </Link>
                </SidebarMenuItem>
              ))}
              
              <div className="my-4 h-px bg-border" />
              
              <SidebarMenuItem>
                  <Link href="/admin/login">
                    <SidebarMenuButton className="w-full justify-start gap-3 h-10 px-4 text-destructive hover:text-destructive hover:bg-destructive/10">
                      <LogOut className="h-5 w-5" />
                      <span>Logout</span>
                    </SidebarMenuButton>
                  </Link>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarContent>
        </Sidebar>
        
        <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
            <header className="h-16 border-b border-border bg-card flex items-center px-6 justify-between lg:justify-end">
                <SidebarTrigger className="lg:hidden" />
                <div className="flex items-center gap-4">
                    <div className="text-sm font-medium text-muted-foreground">Admin User</div>
                    <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
                        A
                    </div>
                </div>
            </header>
            <div className="flex-1 overflow-auto p-6 lg:p-10">
                {children}
            </div>
        </main>
      </div>
    </SidebarProvider>
  );
}
