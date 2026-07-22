import { Hero } from "@/components/hero/Hero";
import { NextShow } from "@/components/next-show/NextShow";
import { TourList } from "@/components/tour/TourList";
import { MusicSection } from "@/components/music/MusicSection";
import { MediaGallery } from "@/components/media/MediaGallery";
import { About } from "@/components/about/About";
import { BookingFooter } from "@/components/footer/BookingFooter";

export default function Home() {
  return (
    <main>
      <Hero />
      <NextShow />
      <TourList />
      <MusicSection />
      <MediaGallery />
      <About />
      <BookingFooter />
    </main>
  );
}
