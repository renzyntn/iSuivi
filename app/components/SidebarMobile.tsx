import Sidebar from "./Sidebar";

export default function SidebarMobile() {
  return (
    <div className="md:hidden fixed inset-0 z-99 bg-dark-custom/70 backdrop-blur-sm transition-transform duration-300">
      <Sidebar />
    </div>
  );
}
