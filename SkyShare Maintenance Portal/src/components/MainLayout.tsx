import { ReactNode } from 'react';
import { SidebarProvider } from './ui/sidebar';
import { AppSidebar } from './AppSidebar';
import { TopBar } from './TopBar';

interface MainLayoutProps {
  children: ReactNode;
  onSignOut: () => void;
  isDark: boolean;
  setIsDark: (dark: boolean) => void;
}

export function MainLayout({ children, onSignOut, isDark, setIsDark }: MainLayoutProps) {
  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <AppSidebar />
        <main className="flex-1 flex flex-col">
          <TopBar onSignOut={onSignOut} isDark={isDark} setIsDark={setIsDark} />
          <div className="flex-1 p-6 bg-background">
            <div className="max-w-7xl mx-auto">
              {children}
            </div>
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}