import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Akinator Dev",
  description: "O Akinator da Bolha Dev",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // url('../img/bg.jpg') no-repeat fixed
  return (
    <div
      className="bg-cover bg-center"
      style={{ backgroundImage: "url('/bg.jpg')" }}
    >
      {children}
    </div>
  );
}
