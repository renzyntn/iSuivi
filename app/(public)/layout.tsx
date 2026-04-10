import Header from "../components/Header";

export default function HomeLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <Header />
      <main className="p-4">{children}</main>
    </>
  );
}
