import { memo } from "react";
import { SidebarProvider, Sidebar } from "common/ui/sidebar";

export const AppSidebar = memo(() => {
  return (
    <SidebarProvider>
      <Sidebar>
        <p>Sidebar</p>
      </Sidebar>
    </SidebarProvider>
  );
});

AppSidebar.displayName = "AppSidebar";
