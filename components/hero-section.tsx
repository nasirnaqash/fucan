import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative h-[calc(100vh-4rem)] flex flex-col overflow-hidden">
      {/* Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0"
      >
        <source src="/fucan.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Dark overlay for better text readability */}
      <div className="absolute inset-0 bg-black/50 z-10" />

      {/* Content - pushes button to bottom */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-20 flex-1 flex flex-col justify-end">
        <div className="pb-8">
          <div className="flex justify-center">
            <Button
              size="lg"
              className="text-base px-8 bg-[#ffc800] hover:bg-[#ffc800]/90 text-black font-semibold"
              asChild
            >
              <a
                href="https://youtube.com/@yourchannel"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Play className="mr-2 h-4 w-4" />
                Subscribe to our Youtube Channel
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
