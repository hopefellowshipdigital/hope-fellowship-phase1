import type { Metadata } from "next";
import Link from "next/link";
import {
  LegalContact,
  LegalPage,
  LegalSection,
  legalLinkClass,
} from "@/components/sections/legal-page";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "The terms for using the Hope Fellowship Church website.",
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Use"
      description="A few simple terms for using this website."
      lastUpdated="December 24, 2026"
      intro={
        <p>
          This website is run by {siteConfig.name}. By using it, you agree to these terms. If you do
          not agree with them, please do not use the website.
        </p>
      }
    >
      <LegalSection title="Using this website">
        <p>
          You are welcome to browse, watch our services and share links to our pages. Please do not:
        </p>
        <ul>
          <li>use the website for anything unlawful, harmful or misleading</li>
          <li>try to break into, disrupt or damage it</li>
          <li>pretend to be, or to speak for, Hope Fellowship Church</li>
        </ul>
      </LegalSection>

      <LegalSection title="Our content">
        <p>
          The church&apos;s name, logo, writing, photos, recordings and videos belong to Hope
          Fellowship Church or are used with permission. You may share links to them and use them for
          personal, non-commercial purposes.
        </p>
        <p>
          Please ask us before you copy, edit or republish them in any other way. Photos of people,
          especially children, must not be copied or reused without our written permission.
        </p>
      </LegalSection>

      <LegalSection title="Accuracy of information">
        <p>
          We do our best to keep service times, events and other details correct, but plans can
          change. If you are making a special trip, please contact us first.
        </p>
      </LegalSection>

      <LegalSection title="Messages and pastoral support">
        <p>
          What we share here is for encouragement and general information. It does not replace advice
          from a doctor, counsellor, lawyer or other professional. We may not see messages right
          away. In an emergency, call the police on 119 or an ambulance on 110.
        </p>
      </LegalSection>

      <LegalSection title="Livestreams and chat">
        <p>
          Livestreams depend on YouTube and on internet service, so we cannot promise that every
          service will be available online. YouTube&apos;s own terms apply when you watch or
          comment. Please be kind and respectful in the chat. We may remove comments or block people
          who are abusive.
        </p>
      </LegalSection>

      <LegalSection title="Links to other websites">
        <p>
          We link to services such as YouTube, Google Maps, Facebook, Instagram and WhatsApp. We do
          not control them and are not responsible for their content or how they work.
        </p>
      </LegalSection>

      <LegalSection title="Our responsibility">
        <p>
          We provide this website free of charge and as it is. We cannot promise that it will always
          be available or free of errors. As far as the law allows, we are not responsible for loss
          that comes from using it or relying on it. Nothing in these terms removes rights or
          responsibilities that the law does not allow us to limit.
        </p>
      </LegalSection>

      <LegalSection title="Privacy and safeguarding">
        <p>
          Please also read our{" "}
          <Link href="/privacy" className={legalLinkClass}>
            Privacy Policy
          </Link>{" "}
          and{" "}
          <Link href="/safeguarding" className={legalLinkClass}>
            Safeguarding Policy
          </Link>
          .
        </p>
      </LegalSection>

      <LegalSection title="Changes and governing law">
        <p>
          We may update these terms, and the date at the top shows the latest version. The laws of
          Jamaica apply to them.
        </p>
      </LegalSection>

      <LegalSection title="Contact us">
        <LegalContact />
      </LegalSection>
    </LegalPage>
  );
}
