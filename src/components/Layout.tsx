import { Outlet } from 'react-router-dom';

import { StyleProvider } from '@/components/ui/StyleProvider';
import SiteBackgroundSlot from '@/components/ui/SiteBackgroundSlot';
import NavbarFullscreen from "@/components/ui/NavbarFullscreen";
import FooterBrand from "@/components/sections/footer/FooterBrand";

export default function Layout() {
  return (
    <StyleProvider buttonVariant="default" siteBackground="none" heroBackground="none">
      <SiteBackgroundSlot />
      <NavbarFullscreen
                logo="Luli Marketing"
                navItems={[
                  { name: "About", href: "#about" },
                  { name: "Services", href: "#services" },
                  { name: "Contact", href: "#contact" },
                ]}
                ctaButton={{ text: "Book Strategy Call", href: "#contact" }}
              />
      <main className="flex-grow">
        <Outlet />
      </main>
      <FooterBrand
                brand="Luli Agency"
                columns={[
                  {
                    items: [
                      { label: "About", href: "#about" },
                      { label: "Services", href: "#services" },
                      { label: "Markets", href: "#about" },
                    ],
                  },
                  {
                    items: [
                      { label: "Web & Shopify", href: "#services" },
                      { label: "SEO & GEO", href: "#services" },
                      { label: "Paid Ads", href: "#services" },
                    ],
                  },
                  {
                    items: [
                      { label: "Social Media", href: "#services" },
                      { label: "Email & SMS", href: "#services" },
                      { label: "Book Call", href: "#contact" },
                    ],
                  },
                ]}
              />
    </StyleProvider>
  );
}
