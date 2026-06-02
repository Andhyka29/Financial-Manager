import "./globals.css";

export const metadata = {
  title: "Finance Manager",
  description: "Website pengatur dan pengelola keuangan"
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <head>
        <link rel="icon" href="/logo.svg" className="h-20 w-20" />
      </head>
      <body className="min-h-screen bg-white bg-gradient-to-br from-white via-slate-50 to-white antialiased">
        {children}
      </body>
    </html>
  );
}