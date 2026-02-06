import React from "react";
import SidebarLink from "./ui/SidebarLink";

export default function Sidebar() {
  return (
    <div className="w-[15%] bg-sidebar-bg h-full overflow-y-auto">
      <div>
        <h1>Sklad</h1>
      </div>

      <ul>
        <SidebarLink title="Dashboard" url="/" />
        <SidebarLink title="Products" url="/products" />
      </ul>
    </div>
  );
}
