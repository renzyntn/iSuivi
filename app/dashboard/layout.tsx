import Sidebar from "../components/Sidebar";

export default function DashboardLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="flex h-screen">
      {/*Conditionally render <SidebarMobile /> here*/}
      <aside className="hidden md:flex">
        <Sidebar />
      </aside>
      <div className="flex-1 p-4 md:p-8 overflow-y-auto">{children}</div>
    </div>
  );
}
