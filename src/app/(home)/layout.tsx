import Navbar from "./_components/navbar"

export default function HomeLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col w-full min-h-screen">
      <Navbar />
      <main className="">{children}</main>
    </div>
  )
}