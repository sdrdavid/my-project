import CustomCursor from "@/components/cursor/Cursor";
import "./globals.css";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body> {/* hide arrow */}
        {/* <CustomCursor /> Capital letter */}
        {children}
      </body>
    </html>
  );
}

