import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

import {Adamina} from 'next/font/google'

const Adafont = Adamina({
  subsets: ['latin'], weight: ['400']
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${Adafont.className}`}
      >
        <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            {children}
          </ThemeProvider>
      </body>
    </html>
  );
}
