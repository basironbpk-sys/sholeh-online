import "./globals.css";

export const metadata = {
  title: "Pernak Pernik Gadget | Laptop & Aksesoris",
  description: "Toko laptop, PC, server, dan aksesoris komputer. Original, bergaransi, dan siap membantu kebutuhan komputasi Anda.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
