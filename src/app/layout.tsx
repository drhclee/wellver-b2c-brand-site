import "@/styles/globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "웰버 | 약사가 설계한 웰니스 라이프",
  description: "건강의 새로운 기준, 웰버와 함께하세요.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>
        <nav style={{
          position: "fixed",
          top: 0,
          width: "100%",
          height: "44px",
          background: "var(--nav-bg)",
          backdropFilter: "saturate(180%) blur(20px)",
          zIndex: 9999,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          borderBottom: "1px solid rgba(0, 0, 0, 0.08)"
        }}>
          <div style={{
            width: "100%",
            maxWidth: "1024px",
            display: "flex",
            justifyContent: "space-between",
            padding: "0 20px",
            fontSize: "12px",
            fontWeight: 500,
            color: "rgba(0,0,0,0.8)"
          }}>
            <div style={{ fontWeight: 600 }}>WELLVER</div>
            <div style={{ display: "flex", gap: "24px" }}>
              <span>Brand</span>
              <span>Products</span>
              <span>Resources</span>
              <span>Support</span>
            </div>
          </div>
        </nav>
        {children}
      </body>
    </html>
  );
}
