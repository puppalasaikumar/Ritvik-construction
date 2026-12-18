import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceDetailClient } from "@/components/ServiceDetailClient";
import { SERVICES, SITE } from "@/data/site";

export function generateStaticParams() {
  return SERVICES.map((service) => ({
    slug: service.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.id === slug);
  if (!service) return {};

  return {
    title: `${service.title} in Nirmal | ${SITE.name}`,
    description: `${service.shortDesc} Serving homeowners across ${SITE.locationFull}. Call ${SITE.phoneDisplay} for a free consultation.`,
    openGraph: {
      title: `${service.title} | ${SITE.name}`,
      description: service.shortDesc,
      type: "article",
      images: [
        {
          url: service.heroImage,
          alt: service.heroAlt,
        },
      ],
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.id === slug);

  if (!service) {
    notFound();
  }

  return <ServiceDetailClient service={service} />;
}
