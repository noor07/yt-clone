import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-roboto",
});

export const metadata: Metadata = {
  title: "Channel dashboard - YouTube Studio",
  description: "YouTube Studio Channel Dashboard Clone",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&icon_names=menu,search,video_call,account_circle,dashboard,analytics,video_library,help,feedback,settings,lightbulb,cloud_upload,arrow_upward,podcasts,forum,subtitles,copyright,monetization_on,magic_button,library_music" rel="stylesheet" />
      </head>
      <body className={`${roboto.variable} ${roboto.className} antialiased h-screen w-screen overflow-hidden flex flex-col bg-yt-bg text-yt-text`}>
        <Header />
        <div className="flex flex-1 overflow-hidden">
          <Sidebar />
          <main className="flex-1 overflow-y-auto bg-[#0f0f0f] p-6 lg:p-8">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
