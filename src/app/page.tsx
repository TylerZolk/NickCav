import { Hero } from "@/components/hero/Hero";
import { NextShow } from "@/components/next-show/NextShow";
import { TourList } from "@/components/tour/TourList";
import { MusicSection } from "@/components/music/MusicSection";
import { MediaGallery } from "@/components/media/MediaGallery";
import { About } from "@/components/about/About";
import { BookingFooter } from "@/components/footer/BookingFooter";
import { getShows, getNextUpcomingShow } from "@/lib/shows";

export const revalidate = 3600;

export default async function Home() {
  const shows = await getShows();
  const nextShow = getNextUpcomingShow(shows);

  return (
    <main>
      <Hero nextShow={nextShow} />
      <NextShow show={nextShow} />
      <TourList shows={shows} />
      <MusicSection />
      <MediaGallery />
      <About />
      <BookingFooter />
    </main>
  );
}
