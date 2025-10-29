import "../styles/globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "筑波科技",
  description: "Official Website of Wuhan Zhubo Technology Co., Ltd.",
  icons: {
    icon: "/favicon.ico", 
  },
};


export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh">
      <body>
        <div className="app-body">
          {children}
        </div>
      </body>
    </html>
  );
}
