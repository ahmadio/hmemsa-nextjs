export const dynamic = "force-dynamic";

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  MapPin,
  Users,
  Calendar,
  HeartPulse,
  Baby,
  Stethoscope,
  ShieldPlus,
  ArrowLeft,
  Heart,
  PlayCircle,
  FileText,
  Presentation,
  Share2,
  Sparkles,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Meknes Neonatal Training Mission | HMEMSA",
  description:
    "HMEMSA's December 2026 neonatal training mission at Pagnon Hospital in Meknes, Morocco — training NICU nurses and midwives in newborn resuscitation, low blood sugar, sepsis, and safe NICU admission.",
};

const LAUNCHGOOD_URL =
  "https://www.launchgood.com/v4/campaign/decreasing_infant_mortality_in_mecnes_morroco";
const PAGE_URL =
  "https://hmemsa.org/programs/meknes-neonatal-training-mission";

const trainingTopics = [
  {
    icon: Baby,
    title: "Newborn resuscitation — “the Golden Minute”",
    description:
      "Helping babies breathe in the first minute of life, following Helping Babies Breathe and Neonatal Resuscitation Program practices.",
  },
  {
    icon: HeartPulse,
    title: "Neonatal hypoglycemia",
    description:
      "Recognizing and treating low blood sugar in newborns, including the use of glucose gel.",
  },
  {
    icon: ShieldPlus,
    title: "Neonatal sepsis",
    description:
      "Spotting the early signs of infection in newborns and responding quickly and safely.",
  },
  {
    icon: Stethoscope,
    title: "NICU admission",
    description:
      "Safe assessment and admission of sick and premature newborns to the neonatal intensive care unit.",
  },
];

const team = [
  {
    name: "Dr. Amina Habib",
    role: "Neonatologist — Project Lead",
    initials: "AH",
  },
  {
    name: "Wafa Bennani",
    role: "NICU Nurse — Lead Support",
    initials: "WB",
  },
];

const story = [
  {
    date: "December 2023",
    title: "Needs assessment at Pagnon Hospital",
    description:
      "HMEMSA's first assessment visit to Hôpital Mère Enfant Pagnon in Meknes, identifying training and equipment needs in the NICU.",
    photos: [] as { src: string; alt: string; caption: string }[],
  },
  {
    date: "June 2025",
    title: "Training week — 20+ clinicians trained",
    description:
      "More than 20 nurses, midwives, and physicians trained in Helping Babies Breathe and the Neonatal Resuscitation Program — including the first baby successfully set up on bubble CPAP.",
    photos: [
      {
        src: "/missions/meknes/training-hands-on.jpg",
        alt: "Hands-on newborn resuscitation training with a manikin in Meknes",
        caption: "Hands-on resuscitation training, June 2025",
      },
      {
        src: "/missions/meknes/baby-cpap.jpg",
        alt: "A newborn baby receiving bubble CPAP care in an incubator",
        caption: "First baby on bubble CPAP",
      },
    ],
  },
  {
    date: "December 2025",
    title: "Skills that stay — 18 nurses trained",
    description:
      "18 nurses trained in Helping Babies Breathe. The NICU was transformed with new curtains, fresh sheets, developmental nests, CPAP machines for babies who need help breathing, and resuscitation supplies for the Golden Minute.",
    photos: [
      {
        src: "/missions/meknes/nicu-nest.jpg",
        alt: "A developmental nest with fresh sheets inside a NICU incubator",
        caption: "Fresh sheets and a developmental nest",
      },
      {
        src: "/missions/meknes/nicu-bassinets.jpg",
        alt: "New bassinets and incubators in the renovated NICU",
        caption: "New bassinets and curtains in the NICU",
      },
    ],
  },
];

export default function MeknesMissionPage() {
  return (
    <div className="container py-10 sm:py-16">
      <div className="mx-auto max-w-4xl">
        <Button asChild variant="ghost" className="mb-6 -ml-4">
          <Link href="/programs">
            <ArrowLeft className="mr-2 h-4 w-4" aria-hidden="true" />
            Back to Programs
          </Link>
        </Button>

        {/* Hero */}
        <section
          aria-labelledby="mission-title"
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-secondary via-secondary to-primary text-white shadow-lg"
        >
          <div className="grid gap-8 p-8 sm:p-10 lg:grid-cols-2 lg:items-center">
            <div>
              <div className="mb-4 flex flex-wrap items-center gap-2">
                <Badge className="bg-white text-secondary hover:bg-white">
                  <Calendar className="mr-1 h-3 w-3" aria-hidden="true" />
                  December 2026
                </Badge>
                <Badge
                  variant="outline"
                  className="border-white/50 text-white"
                >
                  Neonatal Health Education Program
                </Badge>
              </div>
              <h1
                id="mission-title"
                className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl"
              >
                Meknes Neonatal Training Mission
              </h1>
              <p className="mt-4 text-base text-white/90 sm:text-lg">
                Volunteer clinicians training NICU nurses and midwives at
                Pagnon Hospital (Hôpital Mère Enfant Pagnon) in Meknes,
                Morocco — so every newborn gets a safe start in the first
                minutes of life.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button
                  asChild
                  size="lg"
                  className="bg-white text-primary hover:bg-white/90"
                >
                  <a
                    href={LAUNCHGOOD_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Heart className="mr-2 h-4 w-4" aria-hidden="true" />
                    Donate on LaunchGood
                  </a>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-white/60 bg-transparent text-white hover:bg-white/10 hover:text-white"
                >
                  <a href="#presentation-video">
                    <PlayCircle className="mr-2 h-4 w-4" aria-hidden="true" />
                    Watch the video
                  </a>
                </Button>
              </div>
            </div>
            <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
              <Image
                src="/missions/meknes/training-hands-on.jpg"
                alt="A trainer teaching newborn resuscitation on a manikin to nurses and midwives in Meknes"
                width={720}
                height={1500}
                className="h-80 w-full rounded-2xl object-cover shadow-xl ring-1 ring-white/30 sm:h-96"
                priority
              />
              <p className="mt-2 text-center text-xs text-white/80">
                Hands-on resuscitation training, Meknes — June 2025
              </p>
            </div>
          </div>
        </section>

        {/* Quick facts + stats */}
        <section aria-label="Mission facts" className="mt-8">
          <div className="grid gap-4 sm:grid-cols-3">
            <Card>
              <CardContent className="flex items-center gap-3 pt-6">
                <MapPin
                  className="h-5 w-5 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm text-muted-foreground">Location</p>
                  <p className="font-medium">Meknes, Morocco</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="flex items-center gap-3 pt-6">
                <Calendar
                  className="h-5 w-5 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm text-muted-foreground">Mission</p>
                  <p className="font-medium">December 2026</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="flex items-center gap-3 pt-6">
                <Users
                  className="h-5 w-5 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm text-muted-foreground">Who we train</p>
                  <p className="font-medium">NICU nurses &amp; midwives</p>
                </div>
              </CardContent>
            </Card>
          </div>
          <div className="mt-4 grid gap-4 rounded-2xl bg-muted/60 p-6 text-center sm:grid-cols-3">
            <div>
              <p className="text-3xl font-bold text-primary">20+</p>
              <p className="mt-1 text-sm text-muted-foreground">
                nurses, midwives &amp; physicians trained — June 2025
              </p>
            </div>
            <div>
              <p className="text-3xl font-bold text-primary">18</p>
              <p className="mt-1 text-sm text-muted-foreground">
                nurses trained in Helping Babies Breathe — December 2025
              </p>
            </div>
            <div>
              <p className="text-3xl font-bold text-primary">$25,000</p>
              <p className="mt-1 text-sm text-muted-foreground">
                LaunchGood goal for the December 2026 mission
              </p>
            </div>
          </div>
        </section>

        {/* What the team will teach */}
        <section aria-labelledby="teach-heading" className="mt-14">
          <h2
            id="teach-heading"
            className="text-2xl font-bold tracking-tight sm:text-3xl"
          >
            What the team will teach
          </h2>
          <p className="mt-2 text-muted-foreground">
            Four skills that save newborn lives in the first hours and days.
          </p>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {trainingTopics.map((topic) => (
              <Card
                key={topic.title}
                className="transition-shadow hover:shadow-lg"
              >
                <CardHeader>
                  <span className="mb-2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-primary/10">
                    <topic.icon
                      className="h-5 w-5 text-primary"
                      aria-hidden="true"
                    />
                  </span>
                  <CardTitle className="text-lg">{topic.title}</CardTitle>
                  <CardDescription>{topic.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </section>

        {/* Meet the team */}
        <section aria-labelledby="team-heading" className="mt-14">
          <h2
            id="team-heading"
            className="text-2xl font-bold tracking-tight sm:text-3xl"
          >
            Meet the team
          </h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {team.map((member) => (
              <Card
                key={member.name}
                className="transition-shadow hover:shadow-lg"
              >
                <CardHeader className="flex flex-row items-center gap-4 space-y-0">
                  <span
                    aria-hidden="true"
                    className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-secondary text-lg font-bold text-secondary-foreground"
                  >
                    {member.initials}
                  </span>
                  <div>
                    <CardTitle className="text-lg">{member.name}</CardTitle>
                    <CardDescription>{member.role}</CardDescription>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            Full team bios and photos — details coming soon.
          </p>
        </section>

        {/* Our story so far */}
        <section aria-labelledby="story-heading" className="mt-14">
          <h2
            id="story-heading"
            className="text-2xl font-bold tracking-tight sm:text-3xl"
          >
            Our story so far
          </h2>
          <p className="mt-2 text-muted-foreground">
            The December 2026 mission builds on three years of work with the
            team at Pagnon Hospital.
          </p>
          <ol className="relative mt-8 space-y-10 border-l-2 border-primary/20 pl-6 sm:pl-8">
            {story.map((item) => (
              <li key={item.date} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full bg-primary ring-4 ring-background sm:-left-[39px]"
                />
                <p className="text-sm font-semibold uppercase tracking-wide text-primary">
                  {item.date}
                </p>
                <h3 className="mt-1 text-xl font-bold">{item.title}</h3>
                <p className="mt-2 text-muted-foreground">
                  {item.description}
                </p>
                {item.photos.length > 0 && (
                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    {item.photos.map((photo) => (
                      <figure key={photo.src}>
                        <Image
                          src={photo.src}
                          alt={photo.alt}
                          width={736}
                          height={500}
                          className="h-56 w-full rounded-xl object-cover shadow sm:h-64"
                        />
                        <figcaption className="mt-2 text-xs text-muted-foreground">
                          {photo.caption}
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ol>
        </section>

        {/* Presentation & video */}
        <section
          id="presentation-video"
          aria-labelledby="presentation-heading"
          className="mt-14 scroll-mt-24"
        >
          <h2
            id="presentation-heading"
            className="text-2xl font-bold tracking-tight sm:text-3xl"
          >
            Presentation &amp; video
          </h2>
          <p className="mt-2 text-muted-foreground">
            See the program in action — watch the presentation video, or
            download the slides to share with your community.
          </p>
          <Card className="mt-6 overflow-hidden">
            <div className="bg-black">
              <video
                controls
                preload="metadata"
                poster="/missions/meknes/training-hands-on.jpg"
                className="aspect-video w-full"
                aria-label="HMEMSA neonatal program presentation video"
              >
                <source
                  src="/missions/meknes/presentation-video.mp4"
                  type="video/mp4"
                />
                Your browser does not support the video tag. You can{" "}
                <a href="/missions/meknes/presentation-video.mp4">
                  download the video
                </a>{" "}
                instead.
              </video>
            </div>
            <CardContent className="pt-6">
              <div className="flex flex-wrap gap-3">
                <Button asChild>
                  <a
                    href="/missions/meknes/presentation.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FileText className="mr-2 h-4 w-4" aria-hidden="true" />
                    View the presentation (PDF)
                  </a>
                </Button>
                <Button asChild variant="outline">
                  <a href="/missions/meknes/presentation.pptx" download>
                    <Presentation
                      className="mr-2 h-4 w-4"
                      aria-hidden="true"
                    />
                    Download slides (PowerPoint)
                  </a>
                </Button>
              </div>
              <p className="mt-3 text-sm text-muted-foreground">
                9-slide presentation on the HMEMSA Neonatal Health Education
                Program and the Meknes missions.
              </p>
            </CardContent>
          </Card>
        </section>

        {/* Details coming soon */}
        <section aria-labelledby="details-heading" className="mt-14">
          <Card className="border-dashed">
            <CardHeader>
              <CardTitle
                id="details-heading"
                className="flex items-center gap-2 text-xl"
              >
                <Sparkles
                  className="h-5 w-5 text-primary"
                  aria-hidden="true"
                />
                Details coming soon
              </CardTitle>
              <CardDescription>
                Exact December 2026 mission dates, the supply wish list,
                partner organizations, and fundraising events are being
                finalized and will be announced here.
              </CardDescription>
            </CardHeader>
          </Card>
        </section>

        {/* Closing CTA */}
        <section
          aria-labelledby="support-heading"
          className="mt-14 rounded-3xl bg-gradient-to-br from-primary to-secondary p-8 text-center text-white shadow-lg sm:p-10"
        >
          <h2
            id="support-heading"
            className="text-2xl font-bold tracking-tight sm:text-3xl"
          >
            Help every newborn breathe
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-white/90">
            Our LaunchGood campaign, “Decreasing Infant Mortality in Meknes,
            Morroco,” is raising $25,000 to make this mission possible. Every
            donation — and every share — helps a baby in Meknes get a safe
            start.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button
              asChild
              size="lg"
              className="bg-white text-primary hover:bg-white/90"
            >
              <a
                href={LAUNCHGOOD_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Heart className="mr-2 h-4 w-4" aria-hidden="true" />
                Donate on LaunchGood
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white/60 bg-transparent text-white hover:bg-white/10 hover:text-white"
            >
              <a
                href={`https://wa.me/?text=${encodeURIComponent(
                  `Help save newborn lives in Meknes, Morocco — HMEMSA's neonatal training mission: ${PAGE_URL}`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Share2 className="mr-2 h-4 w-4" aria-hidden="true" />
                Share on WhatsApp
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white/60 bg-transparent text-white hover:bg-white/10 hover:text-white"
            >
              <a
                href={`mailto:?subject=${encodeURIComponent(
                  "Meknes Neonatal Training Mission — HMEMSA"
                )}&body=${encodeURIComponent(
                  `Help save newborn lives in Meknes, Morocco — HMEMSA's neonatal training mission:\n${PAGE_URL}\n\nDonate: ${LAUNCHGOOD_URL}`
                )}`}
              >
                <Share2 className="mr-2 h-4 w-4" aria-hidden="true" />
                Share by email
              </a>
            </Button>
          </div>
        </section>
      </div>
    </div>
  );
}
