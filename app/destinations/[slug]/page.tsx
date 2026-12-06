import type { Metadata } from "next";
import { notFound } from "next/navigation";
import DestinationDetail from "@/components/destinations/DestinationDetail";
import {
  destinations,
  destinationBySlug,
  getSimilarDestinations
} from "@/data/destinations";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return destinations.map((destination) => ({ slug: destination.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const destination = destinationBySlug[slug];
  if (!destination) {
    return { title: "Destination introuvable" };
  }
  return {
    title: destination.name.fr,
    description: destination.short.fr
  };
}

export default async function DestinationPage({ params }: PageProps) {
  const { slug } = await params;
  const destination = destinationBySlug[slug];
  if (!destination) {
    notFound();
  }
  const similar = getSimilarDestinations(destination, 3);
  return <DestinationDetail destination={destination} similar={similar} />;
}
