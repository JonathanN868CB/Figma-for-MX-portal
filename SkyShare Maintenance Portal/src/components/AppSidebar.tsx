import { useLocation, useNavigate } from "react-router-dom";
import {
  Calendar,
  CalendarClock,
  ClipboardCheck,
  FileText,
  GraduationCap,
  Kanban,
  LayoutDashboard,
  Plane,
  Settings,
  ShieldCheck,
  Users,
  Wrench,
  Palette,
  Shield,
  Bell,
  Building,
  MessageSquare,
} from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import skyShareLogo from "figma:asset/2d3ada3469f520786d3758d1d5b5cbebf5efffcc.png";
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
} from "./ui/sidebar";

const navigation = [
  {
    title: "Overview",
    items: [
      {
        title: "Dashboard",
        url: "/dashboard",
        icon: LayoutDashboard,
      },
      { title: "Aircraft Info", url: "/aircraft", icon: Plane },
      { title: "AI Assistant", url: "/ai-assistant", icon: MessageSquare },
    ],
  },
  {
    title: "Operations",
    items: [
      {
        title: "Aircraft Conformity",
        url: "/conformity",
        icon: ClipboardCheck,
      },
      { title: "14-Day Check", url: "/checks", icon: Wrench },
      {
        title: "Maintenance Planning",
        url: "/planning",
        icon: CalendarClock,
      },
      {
        title: "Ten or More",
        url: "/ten-or-more",
        icon: Shield,
      },
      {
        title: "Terminal-OGD",
        url: "/terminal-ogd",
        icon: Building,
      },
      {
        title: "Maintenance Control",
        url: "/control",
        icon: ShieldCheck,
      },
      { title: "Projects", url: "/projects", icon: Kanban },
      {
        title: "Training",
        url: "/training",
        icon: GraduationCap,
      },
      { title: "Docs and Links", url: "/docs", icon: FileText },
    ],
  },
  {
    title: "Administration",
    items: [
      {
        title: "Alerts & Notifications",
        url: "/notifications",
        icon: Bell,
      },
      { title: "Users", url: "/admin/users", icon: Users },
      {
        title: "Settings",
        url: "/admin/settings",
        icon: Settings,
      },
    ],
  },
  {
    title: "Development",
    items: [
      {
        title: "Style Guide",
        url: "/style-guide",
        icon: Palette,
      },
    ],
  },
];

export function AppSidebar() {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <div className="flex items-center gap-2 px-2 py-2">
          <div className="flex h-8 w-8 items-center justify-center">
            <ImageWithFallback
              src={skyShareLogo}
              alt="SkyShare Logo"
              className="h-8 w-8 object-contain"
            />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-medium text-skyshare-black dark:text-foreground">
              SkyShare
            </span>
            <span className="text-xs text-skyshare-blue dark:text-skyshare-blue-light">
              Maintenance Portal
            </span>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        {navigation.map((group) => (
          <SidebarGroup key={group.title}>
            <SidebarGroupLabel>{group.title}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {group.items.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      onClick={() => navigate(item.url)}
                      isActive={location.pathname === item.url}
                      tooltip={item.title}
                    >
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>

      <SidebarFooter>
        <div className="text-xs text-muted-foreground px-2 py-2">
          Framework v1.0.0
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}