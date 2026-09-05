import type { Metadata } from "next";
import FloatingThemeToggle from "@/components/FloatingThemeToggle";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kureen Billouin | Web Developer",
  description:
    "Personal portfolio of Kureen Billouin — web developer with an MBA in logistics and supply chain management.",
};

const themeScript = `(function(){try{var s=localStorage.getItem('theme');var d=window.matchMedia('(prefers-color-scheme: dark)').matches;if(s==='dark'||(!s&&d)){document.documentElement.classList.add('dark')}else{document.documentElement.classList.remove('dark')}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="h-full antialiased">
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full bg-slate-50 font-sans text-slate-900 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-100">
        {children}
        <FloatingThemeToggle />
      </body>
    </html>
  );
}
