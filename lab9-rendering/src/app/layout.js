import "./globals.css";

export const metadata = {
  title: "Lab 09 - Next.js Rendering Methods",
  description: "Exploring SSR, SSG and CSR in Next.js",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
