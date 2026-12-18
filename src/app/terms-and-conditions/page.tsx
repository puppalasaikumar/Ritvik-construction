import type { Metadata } from "next";
import { LegalPageShell, LegalSection } from "@/components/LegalPageShell";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: `Terms & Conditions | ${SITE.name}`,
  description: `Detailed terms and conditions governing website use, project estimates, construction agreements, approvals, and services of ${SITE.name} in Nirmal, Telangana.`,
  openGraph: {
    title: `Terms & Conditions | ${SITE.name}`,
    description: `Terms governing website content and residential construction engagements with ${SITE.name} in Nirmal, Telangana.`,
    type: "article",
  },
};

const TERMS_SECTIONS: LegalSection[] = [
  {
    id: "acceptance",
    title: "Acceptance of Terms",
    paragraphs: [
      `These Terms & Conditions govern your access to and use of the ${SITE.name} website and outline the general framework for enquiries related to our residential construction services in ${SITE.locationFull}.`,
      `By browsing this website, requesting a quote, or contacting our team, you agree to comply with these Terms & Conditions and all applicable laws of India. If you do not agree with any portion of these terms, please refrain from using the website.`,
    ],
  },
  {
    id: "informational-purpose",
    title: "Informational Purpose & Non-Binding Estimates",
    paragraphs: [
      `All descriptions, service summaries, process outlines, and sample project figures displayed on this website are provided solely for general informational purposes.`,
      `Nothing on this website—including preliminary discussions, verbal guidance, or initial responses to quote requests—constitutes a binding contract, guaranteed price quote, or fixed construction schedule. Final pricing, scope, material brands, and delivery schedules take effect exclusively through a signed written Construction Agreement.`,
    ],
  },
  {
    id: "visuals-and-plans",
    title: "Architectural Visuals & Representative Imagery",
    paragraphs: [
      `Photographs, 3D elevation previews, and project gallery images showcased on this website are intended to illustrate architectural concepts, design styles, finishing palettes, and craftsmanship standards available through ${SITE.name}.`,
      `Actual completed homes vary according to plot dimensions, soil conditions, client customization choices, municipal setback rules, material availability, and approved architectural drawings.`,
    ],
  },
  {
    id: "agreements-and-scope",
    title: "Construction Agreements & Scope of Work",
    paragraphs: [
      `Before physical construction begins on any residential project, both the homeowner ("Client") and ${SITE.name} execute a written agreement specifying:`,
    ],
    bullets: [
      "Approved 2D floor plans, structural drawings, and exterior elevation scope",
      "Itemized Bill of Quantities (BOQ) and material specification schedule",
      "Included services (civil works, electrical, plumbing, plastering, flooring, painting, woodwork, interiors, or turnkey handover)",
      "Explicit exclusions (such as compound walls, borewells, government fees, electricity transformer/meter deposits, or external utility charges unless expressly included)",
      "Stage-wise payment milestones and expected completion schedule",
    ],
  },
  {
    id: "pricing-and-payments",
    title: "Pricing, Taxes & Stage-Wise Payments",
    paragraphs: [
      `We strive to provide transparent pricing with clear written quotations and no hidden costs. Statutory taxes, GST (where applicable), municipal fees, registration charges, and third-party utility deposits are payable separately unless explicitly listed as included in your signed agreement.`,
      `Payments are linked to agreed construction milestones (such as excavation/foundation, plinth, slab casting, brickwork, plastering, finishing, and handover). Timely release of milestone payments helps maintain uninterrupted material procurement, labor deployment, and schedule adherence.`,
    ],
  },
  {
    id: "materials-and-site-access",
    title: "Materials, Quality Standards & Site Access",
    paragraphs: [
      `All primary materials—including cement, TMT reinforcement steel, sand, aggregates, bricks/blocks, plumbing lines, electrical cabling, and finishing fittings—are procured strictly in accordance with the brands and grades agreed in the written BOQ.`,
      `The Client agrees to ensure clear legal ownership of the plot, unobstructed site access for delivery vehicles and crew, and basic temporary access to electricity and water as defined in the project contract.`,
    ],
  },
  {
    id: "timelines-and-force-majeure",
    title: "Project Timelines & Force Majeure",
    paragraphs: [
      `${SITE.name} prioritizes reliable, on-time project handover and provides regular progress updates throughout construction. However, estimated timelines may require reasonable adjustment due to events beyond our control ("Force Majeure") or Client-driven delays, including:`,
    ],
    bullets: [
      "Severe weather, heavy monsoon rains, flooding, or natural calamities",
      "Government restrictions, regulatory hold-ups, strikes, or public health emergencies",
      "Market-wide shortages or transport disruptions of essential building materials",
      "Delayed municipal approvals, design changes, or late milestone approvals by the Client",
    ],
  },
  {
    id: "building-approvals",
    title: "Municipal Approvals & Client Compliance",
    paragraphs: [
      `Where Building Approval assistance is included in your scope, ${SITE.name} helps prepare drawings, documentation checklists, and submission support aligned with TS-bPASS and local municipal regulations in Nirmal.`,
      `Final approval timelines, fee assessments, inspections, and statutory permissions remain solely under the authority of the respective government departments. The Client remains responsible for clear title documents, boundary accuracy, and timely payment of official government fees.`,
    ],
  },
  {
    id: "changes-and-variations",
    title: "Design Changes & Work Variations",
    paragraphs: [
      `Clients may request modifications to layouts, finishes, fixtures, or structural elements during construction. Any alteration outside the originally signed BOQ—including upgrades to premium materials or extra built-up area—is documented in writing as a Variation Order detailing the revised cost and schedule impact before execution.`,
    ],
  },
  {
    id: "handover-and-warranties",
    title: "Handover, Inspection & Post-Completion Support",
    paragraphs: [
      `Upon substantial completion, a joint walkthrough and punch-list inspection are conducted with the Client to verify finishing quality, fixtures, doors/windows, electrical points, and plumbing fittings prior to formal key handover.`,
      `Any workmanship or structural support terms after handover are governed specifically by the warranty provisions stated in your signed Construction Agreement and the manufacturer warranties applicable to third-party fittings, paints, pumps, and electrical appliances.`,
    ],
  },
  {
    id: "intellectual-property",
    title: "Intellectual Property & Website Content",
    paragraphs: [
      `The ${SITE.name} brand name, logo mark, custom icons, text copy, layout design, and published visual assets on this website are the property of ${SITE.name} or used under authorized license.`,
      `You may view and share links to this website for personal, non-commercial home-building research. Copying, republishing, scraping, modifying, or using our brand identity or content for competing commercial purposes without prior written permission is prohibited.`,
    ],
  },
  {
    id: "limitation-of-liability",
    title: "Limitation of Liability",
    paragraphs: [
      `While we make every reasonable effort to keep website information accurate and up to date, we do not warrant that the site will always be uninterrupted, error-free, or completely current.`,
      `To the fullest extent permitted under Indian law, ${SITE.name} shall not be liable for any indirect, incidental, consequential, or special damages arising solely from your use of, or inability to use, this informational website. Liability arising from an actual construction engagement is strictly governed by the executed written Construction Agreement.`,
    ],
  },
  {
    id: "external-links",
    title: "Third-Party Links",
    paragraphs: [
      `Links to third-party social media networks or external resources are provided purely for convenience. ${SITE.name} does not endorse and bears no responsibility for the availability, accuracy, or content of external websites.`,
    ],
  },
  {
    id: "governing-law",
    title: "Governing Law & Jurisdiction",
    paragraphs: [
      `These Terms & Conditions are governed by and construed in accordance with the laws of India. Any dispute arising out of or relating to the use of this website shall be subject to the exclusive jurisdiction of the competent courts located in Nirmal, Telangana.`,
    ],
  },
  {
    id: "amendments",
    title: "Changes to These Terms",
    paragraphs: [
      `We reserve the right to revise or update these Terms & Conditions at any time to reflect legal, operational, or service updates. Continued use of the website after revised terms are published indicates your acceptance of the updated Terms & Conditions.`,
    ],
  },
];

export default function TermsAndConditionsPage() {
  return (
    <LegalPageShell
      eyebrow="Legal Documentation"
      title="Terms & Conditions"
      subtitle={`Please read these terms carefully before using the ${SITE.name} website or engaging our residential construction services in Nirmal, Telangana.`}
      effectiveDate="December 18, 2026"
      lastUpdated="December 18, 2026"
      activePath="/terms-and-conditions"
      sections={TERMS_SECTIONS}
    />
  );
}
