import type { Metadata } from "next";
import { LegalPageShell, LegalSection } from "@/components/LegalPageShell";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: `Privacy Policy | ${SITE.name}`,
  description: `Detailed privacy policy explaining how ${SITE.name} in Nirmal, Telangana handles contact enquiries, technical logs, and user privacy.`,
  openGraph: {
    title: `Privacy Policy | ${SITE.name}`,
    description: `How ${SITE.name} respects and protects visitor and homeowner privacy in Nirmal, Telangana.`,
    type: "article",
  },
};

const PRIVACY_SECTIONS: LegalSection[] = [
  {
    id: "overview",
    title: "Overview & Scope",
    paragraphs: [
      `${SITE.name} ("we", "our", or "us"), operating in ${SITE.locationFull}, is committed to protecting the privacy of homeowners, prospective clients, and visitors who browse our website or contact us for residential construction services.`,
      `This Privacy Policy describes what information may be shared when you visit our website, submit an enquiry, call us, or communicate with us by email, and how that information is used and safeguarded. By accessing or using this website, you acknowledge the practices described on this page.`,
    ],
  },
  {
    id: "information-you-provide",
    title: "Information You Voluntarily Provide",
    paragraphs: [
      `You can browse our entire website without creating an account or submitting personal data. We only receive personal information when you actively choose to reach out to us through the "Get a Free Quote" flow, by phone (${SITE.phoneDisplay}), or by email (${SITE.email}).`,
    ],
    bullets: [
      "Full name and preferred contact details",
      "Telephone / mobile number for callbacks and site visit coordination",
      "Email address (when contacting us by email)",
      "Service type of interest (such as House Construction, Architectural Designs, Building Approval, Renovation & Remodeling, Interior Works, or Turnkey Projects)",
      "Optional project details such as plot dimensions, site location in or around Nirmal, planned floors, or preferred construction timeline",
    ],
  },
  {
    id: "how-quote-modal-works",
    title: "How Quote Requests Are Processed",
    paragraphs: [
      `Our "Get a Free Quote" modal performs validation inside your web browser solely to help ensure your enquiry is complete before you reach out.`,
      `This website does not store your form submission in an online website database or transmit your entered details to third-party marketing platforms. After validation, the confirmation view lets you either call our office directly via a tel: link or open your own email application with a pre-filled message addressed to ${SITE.email}. You remain in full control of whether and when you send that email or place that call.`,
    ],
  },
  {
    id: "use-of-information",
    title: "How We Use Your Information",
    paragraphs: [
      `Any personal or project information you share directly with our team by phone, email, or in-person consultation is used strictly for legitimate residential construction and customer-support purposes:`,
    ],
    bullets: [
      "Responding to your construction questions and free consultation requests",
      "Scheduling plot inspections and site visits in and around Nirmal, Telangana",
      "Preparing architectural design proposals, Bills of Quantities (BOQ), and project estimates",
      "Coordinating ongoing construction updates, municipal approvals, and handover schedules for active clients",
      "Maintaining essential accounting, invoicing, and legal records required under applicable Indian laws",
    ],
  },
  {
    id: "cookies-and-logs",
    title: "Cookies, Fonts & Hosting Server Logs",
    paragraphs: [
      `We do not intentionally place advertising cookies, cross-site behavioral trackers, or invasive analytics scripts on this website.`,
      `However, standard web infrastructure providers (such as our hosting platform) may automatically record limited technical log information—such as IP address, browser type, device type, operating system, referring page, and timestamp—to keep the website fast, secure, and protected from abuse or downtime.`,
      `Typography assets (Outfit and Inter fonts) are optimized and bundled at build time via Next.js font optimization so visitor browsers do not need to send routine tracking cookies to font CDNs during page loads.`,
    ],
  },
  {
    id: "third-party-links",
    title: "Third-Party Websites & Social Links",
    paragraphs: [
      `Our website contains outbound links to external platforms such as Instagram, Facebook, YouTube, and LinkedIn. Clicking those links takes you outside our website to platforms operated independently under their own privacy policies and terms.`,
      `We do not control and are not responsible for the data collection, tracking, or privacy practices of external websites. We encourage you to review the privacy notice of any third-party platform you choose to visit.`,
    ],
  },
  {
    id: "data-sharing",
    title: "Data Sharing & Confidentiality",
    paragraphs: [
      `We never sell, rent, trade, or lease homeowner contact information to telemarketers, brokers, or unrelated third parties.`,
      `Information you entrust to us during an active project is shared only when strictly necessary to execute your home build or satisfy a legal obligation:`,
    ],
    bullets: [
      "Authorized architects, structural engineers, or site supervisors directly working on your project",
      "Municipal or local statutory authorities (such as TS-bPASS / local body approval submissions) with your knowledge and consent",
      "Statutory, judicial, or regulatory bodies when required to comply with applicable Indian law",
    ],
  },
  {
    id: "retention-and-security",
    title: "Data Retention & Safeguards",
    paragraphs: [
      `Email messages, drawings, quotations, and project correspondence sent directly to ${SITE.email} or shared during consultations are retained only for as long as reasonably required to address your enquiry, deliver your construction project, support agreed post-handover needs, and meet tax or statutory record-keeping requirements.`,
      `We take practical administrative and technical precautions to protect client contact information and project documents against unauthorized access, accidental loss, or misuse. Please note that no method of electronic transmission over email or the internet can be guaranteed 100% secure; avoid sending sensitive financial credentials, passwords, or government ID numbers unless specifically requested through an agreed offline or verified channel.`,
    ],
  },
  {
    id: "your-rights",
    title: "Your Privacy Rights & Choices",
    paragraphs: [
      `You may contact us at any time to request reasonable access to, correction of, or deletion of personal contact details that you previously emailed or shared with us (subject to any legal or contractual record-keeping obligations for active or completed projects).`,
      `To exercise any of these requests, please write to ${SITE.email} or call ${SITE.phoneDisplay} from the contact number associated with your enquiry so we can verify the request safely.`,
    ],
  },
  {
    id: "childrens-privacy",
    title: "Children's Privacy",
    paragraphs: [
      `Our website and residential construction services are intended for adults and homeowners planning property projects. We do not knowingly collect personal information from children under the age of 18. If you believe a minor has shared personal information with us, please notify us immediately so we can delete it promptly.`,
    ],
  },
  {
    id: "policy-updates",
    title: "Updates to This Privacy Policy",
    paragraphs: [
      `We may update this Privacy Policy periodically to reflect changes to our website features, business operations, or applicable laws in India (including evolving digital privacy standards). When updates are made, the revised version will be posted on this page with an updated "Last Updated" date.`,
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPageShell
      eyebrow="Legal Documentation"
      title="Privacy Policy"
      subtitle={`How ${SITE.name} handles visitor information, quote enquiries, client communications, and digital privacy across our website.`}
      effectiveDate="December 18, 2026"
      lastUpdated="December 18, 2026"
      activePath="/privacy-policy"
      sections={PRIVACY_SECTIONS}
    />
  );
}
