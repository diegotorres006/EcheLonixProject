import Navbar from "@/components/layout/Navbar";
import AccessGuard from "@/components/auth/AccessGuard";

export default function ComunidadLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AccessGuard>
      <div className="flex flex-col min-h-screen bg-[#020617] font-sans">
        <Navbar />
        <main className="flex-1 overflow-y-auto relative z-0">
          {children}
        </main>
      </div>
    </AccessGuard>
  );
}
