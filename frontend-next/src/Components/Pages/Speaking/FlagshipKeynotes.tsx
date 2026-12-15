"use client";

import React from "react";
import Link from "next/link";

import keynoteStage from "../../../assets/speaking/int5Dubai.png";
import keynoteTeam from "../../../assets/speaking/inspiringInsight.png";
import keynoteCandid from "../../../assets/speaking/eventinpakistan.png";
import { ANALYTICS_EVENTS } from "../../../utils/analytics";
import { useCMS } from "../../../context/CMSContext";
import {
  Body,
  Card,
  CheckList,
  MediaFrame,
  PrimaryLink,
  Reveal,
  Section,
  SectionHeading,
} from "../../Shared/SectionKit";

type Keynote = {
  number: string;
  title: string;
  promise: string;
  description: string;
  outcomes: string[];
  bestFor: string;
  note?: {
    text: string;
    href: string;
  };
  image: string;
  imageAlt: string;
};

const keynotes: Keynote[] = [
  {
    number: "01",
    title: "The Unfair Advantage in the age of AI",
    promise:
      "How leaders identify the advantages they already possess, and use AI to amplify rather than erase them.",
    description:
      "AI is changing how advantage is created, but not every organisation needs the same tools or strategy. In this keynote, Ash shows leaders how to identify the assets, context, relationships, judgement and capabilities that competitors cannot easily copy, and how to use AI to multiply their value.",
    outcomes: [
      "Distinguish genuine competitive advantage from AI theatre",
      "Apply the MILES framework to an individual, team or organisation",
      "Identify where AI creates leverage and where it risks eroding differentiation",
      "Choose practical next steps rather than accumulating more tools",
    ],
    bestFor:
      "Executive audiences, innovation events, founder conferences, strategy days and organisations navigating AI driven change.",
    image: keynoteStage.src,
    imageAlt:
      "Ash Ali presenting the MILES framework to a seated audience at in5 Dubai",
  },
  {
    number: "02",
    title: "The human advantage: leading when AI changes the work",
    promise: "What must stay human when machines become faster, cheaper and more capable.",
    description:
      "AI can increase output while quietly weakening judgement, curiosity and ownership. Ash explores the capabilities leaders must protect and strengthen, and how to build teams that use AI confidently without outsourcing their thinking.",
    outcomes: [
      "Recognise the human capabilities that become more valuable as AI spreads",
      "Separate productive augmentation from passive dependence",
      "Create an environment that rewards curiosity, judgement and experimentation",
      "Translate AI anxiety into practical leadership choices",
    ],
    bestFor:
      "Leadership conferences, people and talent programmes, future-of-work events, transformation teams and management offsites.",
    image: keynoteTeam.src,
    imageAlt:
      "Ash Ali speaking to a team at Salesforce with The Unfair Advantage on screen behind him",
  },
  {
    number: "03",
    title: "From outsider to operator: building advantage without the usual access",
    promise:
      "A candid founder story about background, reinvention, judgement and creating opportunity before anyone gives permission.",
    description:
      "Raised in inner-city Birmingham, Ash left college twice, taught himself digital skills and went on to help build one of the UK's defining technology growth stories. This is not an overnight-success tale. It is a practical account of curiosity, constraint, access, mistakes and learning how to turn difference into momentum.",
    outcomes: [
      "See background and identity as potential sources of advantage",
      "Understand the role of access, timing, networks and self-belief",
      "Take action before certainty or permission arrives",
      "Build a more honest definition of success and resilience",
    ],
    bestFor:
      "Company-wide events, talent and inclusion programmes, and leadership development cohorts",
    note: {
      text: "Limited availability for Universities and education programmes.",
      href: "/giving-back",
    },
    image: keynoteCandid.src,
    imageAlt:
      "Ash Ali working through ideas at a whiteboard with a small group of founders",
  },
];

/** §2 — Three flagship keynotes. */
const FlagshipKeynotes: React.FC = () => {
  const { cmsData } = useCMS();
  const fallbackImages = [keynoteStage.src, keynoteTeam.src, keynoteCandid.src];
  const fallbackAlts = [
    "Ash Ali presenting the MILES framework to a seated audience at in5 Dubai",
    "Ash Ali speaking to a team at Salesforce with The Unfair Advantage on screen behind him",
    "Ash Ali working through ideas at a whiteboard with a small group of founders",
  ];

  const cmsList = (cmsData?.keynotes || [])
    .filter((k) => k.published !== false)
    .sort((a, b) => (a.order ?? 999) - (b.order ?? 999));
  const items: Keynote[] =
    cmsList.length > 0
      ? cmsList.map((k, idx) => ({
          number: k.number || (k.order ? `0${k.order}` : `0${idx + 1}`),
          title: k.title,
          promise: k.promise || k.subtitle || "",
          description: k.description,
          outcomes:
            k.outcomes && k.outcomes.length > 0
              ? k.outcomes
              : k.takeaways && k.takeaways.length > 0
              ? k.takeaways
              : keynotes[idx]?.outcomes || [],
          bestFor: k.bestFor || k.targetAudience || keynotes[idx]?.bestFor || "",
          note: k.note || keynotes[idx]?.note,
          image: k.image || fallbackImages[idx % fallbackImages.length],
          imageAlt: k.imageAlt || fallbackAlts[idx % fallbackAlts.length],
        }))
      : keynotes;

  // Heading counts the keynotes actually rendered, so it cannot go stale
  // when a keynote is added or removed in the CMS.
  const countWords = [
    "No",
    "One",
    "Two",
    "Three",
    "Four",
    "Five",
    "Six",
    "Seven",
    "Eight",
    "Nine",
    "Ten",
  ];
  const countWord = countWords[items.length] || String(items.length);
  const keynoteNoun = items.length === 1 ? "keynote" : "keynotes";

  // CMS override wins; {count} inside it is replaced with the live count.
  const cmsHeading = cmsData?.keynotesSection?.heading?.trim();
  const heading = cmsHeading
    ? cmsHeading.replace(/\{count\}/gi, countWord.toLowerCase())
    : `${countWord} ${keynoteNoun}, each built around a decision the room needs to make.`;

  return (
    <Section id="keynotes">
      <div className="flex flex-col gap-12">
        <Reveal className="mx-auto max-w-3xl text-center">
          <SectionHeading>
            {heading}
          </SectionHeading>
        </Reveal>

        <div className="flex flex-col gap-5">
          {items.map((keynote, i) => (
            <Reveal key={keynote.number || i} delay={i * 0.06}>
              <Card>
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
                  <div className="lg:col-span-7">
                    <span className="text-[11px] font-medium tracking-[0.2em] text-[#d97736]">
                      {keynote.number}
                    </span>
                  <h3 className="mt-4 text-[17px] font-semibold leading-snug tracking-tight text-white sm:text-[19px]">
                    {keynote.title}
                  </h3>
                  <p className="mt-4 text-[13px] font-normal leading-[1.75] tracking-wide text-gray-300 antialiased sm:text-[14px]">
                    {keynote.promise}
                  </p>
                  <Body className="mt-4">{keynote.description}</Body>

                  <div className="mt-6">
                    <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-gray-500">
                      Best for
                    </p>
                    <Body className="mt-2">{keynote.bestFor}</Body>
                    {keynote.note && (
                      <p className="mt-2.5 text-[13px] sm:text-[14px]">
                        <Link
                          href={keynote.note.href}
                          className="text-[#FF781D] hover:text-[#ff9245] underline underline-offset-4 transition-colors font-medium inline-block"
                        >
                          {keynote.note.text}
                        </Link>
                      </p>
                    )}
                  </div>

                  <div className="mt-7">
                    <PrimaryLink to="/contact" event={ANALYTICS_EVENTS.keynoteEnquiryClick}>
                      Enquire about a keynote
                    </PrimaryLink>
                  </div>
                </div>

                <div className="flex flex-col gap-5 lg:col-span-5">
                  <MediaFrame src={keynote.image} alt={keynote.imageAlt} ratio="aspect-[16/10]" />

                  <div className="rounded-[4px] border border-white/[0.06] bg-[#141414] p-5 sm:p-6">
                    <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-gray-500">
                      Audiences leave able to
                    </p>
                    <CheckList className="mt-4" items={keynote.outcomes} />
                  </div>
                </div>
              </div>
            </Card>
          </Reveal>
        ))}
      </div>
    </div>
    </Section>
  );
};

export default FlagshipKeynotes;
