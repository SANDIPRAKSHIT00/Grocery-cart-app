import "./globals.css";

export const metadata = {
  title: "Grocery Cart App",
  description: "Next.js Grocery Cart with Discounts & Coupons",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
