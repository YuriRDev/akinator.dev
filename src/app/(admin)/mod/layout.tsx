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
  return (
    <div
      style={{
        backgroundSize: "6em 6em",
        backgroundImage:
          "linear-gradient(rgba(58, 58, 58, 0.7) .1em, transparent .1em), linear-gradient(90deg, rgba(58, 58, 58, 0.7) .1em, transparent .1em)",
      }}
      className="bg-[#1D1D1D] p-4 overflow-x-hidden min-h-screen"
    >
      {children}
    </div>
  );
}
