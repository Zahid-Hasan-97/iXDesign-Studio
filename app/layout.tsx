import "./globals.css";

export const metadata = {
  title: 'iXDesign Studio',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-sans text-gray-900 min-h-screen flex flex-col antialiased selection:bg-gray-900 selection:text-white scroll-smooth">
        {children}
      </body>
    </html>
  );
}