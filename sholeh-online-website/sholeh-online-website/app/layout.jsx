
import "./globals.css";

export const metadata = {
  title: "Pernak Pernik Gadget | Laptop, PC & Server",
  description:
    "Pernak Pernik Gadget menyediakan laptop, PC, workstation, server, dan aksesoris komputer original dengan garansi dan layanan terpercaya.",
  applicationName: "Pernak Pernik Gadget",
  keywords: [
    "Pernak Pernik Gadget",
    "jual laptop",
    "jual PC",
    "server",
    "aksesoris komputer"
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
