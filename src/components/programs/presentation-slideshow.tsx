"use client";

import * as React from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export type PresentationSlide = {
  src: string;
  alt: string;
};

type PresentationSlideshowProps = {
  slides: PresentationSlide[];
  label: string;
};

export function PresentationSlideshow({
  slides,
  label,
}: PresentationSlideshowProps) {
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);
  const [count, setCount] = React.useState(slides.length);

  React.useEffect(() => {
    if (!api) {
      return;
    }

    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap());

    const onSelect = () => {
      setCurrent(api.selectedScrollSnap());
    };

    api.on("select", onSelect);
    api.on("reInit", onSelect);

    return () => {
      api.off("select", onSelect);
      api.off("reInit", onSelect);
    };
  }, [api]);

  return (
    <div>
      <Carousel
        setApi={setApi}
        opts={{ loop: true }}
        aria-label={label}
        className="w-full"
      >
        <CarouselContent>
          {slides.map((slide, index) => (
            <CarouselItem key={slide.src}>
              <Image
                src={slide.src}
                alt={slide.alt}
                width={2000}
                height={1125}
                className="aspect-video w-full rounded-xl bg-muted object-contain ring-1 ring-border"
                priority={index === 0}
              />
            </CarouselItem>
          ))}
        </CarouselContent>
        <Button
          type="button"
          variant="outline"
          size="icon"
          onClick={() => api?.scrollPrev()}
          className="absolute left-3 top-1/2 h-10 w-10 -translate-y-1/2 rounded-full bg-background/90 shadow-md backdrop-blur hover:bg-background"
          aria-label="Previous slide"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </Button>
        <Button
          type="button"
          variant="outline"
          size="icon"
          onClick={() => api?.scrollNext()}
          className="absolute right-3 top-1/2 h-10 w-10 -translate-y-1/2 rounded-full bg-background/90 shadow-md backdrop-blur hover:bg-background"
          aria-label="Next slide"
        >
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </Button>
      </Carousel>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <Button
          type="button"
          variant="outline"
          onClick={() => api?.scrollPrev()}
        >
          <ChevronLeft className="mr-1 h-4 w-4" aria-hidden="true" />
          Previous
        </Button>

        <div className="flex items-center gap-3">
          <div
            className="flex items-center gap-1.5"
            role="tablist"
            aria-label="Choose a slide"
          >
            {slides.map((slide, index) => (
              <button
                key={slide.src}
                type="button"
                role="tab"
                aria-selected={index === current}
                aria-label={`Go to slide ${index + 1} of ${count}`}
                onClick={() => api?.scrollTo(index)}
                className={cn(
                  "h-2.5 rounded-full transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                  index === current
                    ? "w-6 bg-primary"
                    : "w-2.5 bg-muted-foreground/30 hover:bg-muted-foreground/50"
                )}
              />
            ))}
          </div>
          <p
            className="text-sm tabular-nums text-muted-foreground"
            aria-live="polite"
          >
            {current + 1} / {count}
          </p>
        </div>

        <Button
          type="button"
          variant="outline"
          onClick={() => api?.scrollNext()}
        >
          Next
          <ChevronRight className="ml-1 h-4 w-4" aria-hidden="true" />
        </Button>
      </div>
    </div>
  );
}
