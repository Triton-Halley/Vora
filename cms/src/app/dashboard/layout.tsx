import Navigation from "@/components/cms/navigation/Navigation";
import Header from "@/components/cms/Header";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="w-full overflow-hidden flex">
      <div className="w-2/12 bg-[#15161b] min-h-screen p-5 max-h-full">
        <Navigation />
      </div>
      <div className="w-10/12 overflow-hidden">
        <div className="w-full">
          <Header />
        </div>
        <div className="overflow-hidden">
          {children}
        </div>
      </div>
    </div>

  );
}
