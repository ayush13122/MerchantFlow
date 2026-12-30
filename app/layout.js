import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { AppShell } from "@/components/AppShell";

export const metadata = {
  title: "MerchantFlow — Commerce, connected",
  description: "Discover products, shop confidently, and understand what drives growth."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <AppShell>{children}</AppShell>
        </CartProvider>
      </body>
    </html>
  );
}
