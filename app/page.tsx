import { MotionProvider } from "@/components/MotionProvider";
import BeautyBar from "@/components/BeautyBar";
import BeautyBarFooter from "@/components/BeautyBarFooter";

/**
 * TEMPORARY: lash business only.
 * The creator sections (Nav, Hero, Marquee, About, Services, Portfolio, Social,
 * MediaKit, Inquiry, Footer) are still in /components — to bring them back,
 * restore this file from the `main` branch.
 */
export default function Home() {
  return (
    <MotionProvider>
      <main id="main">
        <BeautyBar number="01" />
      </main>
      <BeautyBarFooter />
    </MotionProvider>
  );
}
