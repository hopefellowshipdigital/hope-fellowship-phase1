import type { Metadata } from "next";
import {
  LegalContact,
  LegalExternalLink,
  LegalPage,
  LegalSection,
} from "@/components/sections/legal-page";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Hope Fellowship Church handles personal information on this website.",
};

/*
 * Keep this page true to what the site does. Update it BEFORE adding a form,
 * analytics, online giving, accounts or email sign-up.
 */
const lastUpdated = "December 24, 2026";

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      description="What this website collects, why, and the choices you have."
      lastUpdated={lastUpdated}
      intro={
        <>
            <p>
              {siteConfig.name}{" "}
              (&ldquo;we&rdquo;, &ldquo;us&rdquo;) runs this website and is
              responsible for the personal information described here. We handle it under
              Jamaica&apos;s Data Protection Act, 2020.
            </p>
            <p>
              You can visit this website without telling us who you are. It has no accounts, no
              online forms and no online payments. It carries no advertising and does not use
              analytics tools to follow what you do.
            </p>
        </>
      }
    >

          <LegalSection title="Information you give us">
            <p>
              When you call, email or message us on WhatsApp, we receive your contact details and
              whatever you choose to share. We use them to reply, answer your questions, pray with
              you, offer pastoral support, or help you plan a visit.
            </p>
            <p>
              Prayer requests and pastoral conversations can be very personal, and may touch on
              your faith or health. Please share only what you are comfortable sharing. We limit
              this information to the people who need it to care for you.
            </p>
          </LegalSection>

          <LegalSection title="Information collected automatically">
            <p>
              Like most websites, ours is delivered by a hosting company. Netlify, our host, is
              based in the United States and receives technical details such as your IP address,
              browser type, the page you asked for and the time. This keeps the website running
              and secure.
            </p>
          </LegalSection>

          <LegalSection title="YouTube, Google Maps and other services">
            <p>Some parts of this website come directly from other companies:</p>
            <ul>
              <li>
                <strong>YouTube</strong>{" "}
                provides our videos, video pictures and live chat. We use
                YouTube&apos;s privacy-enhanced player for videos. When you play a video or use the
                chat, YouTube may store information on your device. Anything you post in the chat is
                public.
              </li>
              <li>
                <strong>Google Maps</strong> provides the map on our visitor pages.
              </li>
              <li>
                <strong>Facebook, Instagram and WhatsApp</strong> are linked from this website. They
                receive information about you if you follow those links.
              </li>
            </ul>
            <p>
              These companies can see technical details such as your IP address, and may handle them
              outside Jamaica under their own policies. YouTube and Google Maps are covered by{" "}
              <LegalExternalLink href="https://policies.google.com/privacy">
                Google&apos;s Privacy Policy
              </LegalExternalLink>
              .
            </p>
          </LegalSection>

          <LegalSection title="Photos, video and livestreams">
            <p>
              We stream services on YouTube and share photos and recordings of church life, so you
              may be seen or heard if you attend. If you would rather not appear, please speak to a
              member of our team when you arrive.
            </p>
            <p>
              If you or your child appear in a photo on this website and you would like it removed,
              contact us and we will take it down.
            </p>
          </LegalSection>

          <LegalSection title="Sharing and keeping information">
            <p>
              We do not sell personal information. We share it only with the services described
              above, when you ask us to, when the law requires it, or when it is needed to protect
              someone from serious harm.
            </p>
            <p>
              We keep messages only for as long as we need them to respond, follow up with you, or
              meet a legal duty.
            </p>
          </LegalSection>

          <LegalSection title="Your rights">
            <p>Under the Data Protection Act, you can ask us to:</p>
            <ul>
              <li>tell you whether we hold information about you, and give you access to it</li>
              <li>correct information that is wrong or incomplete</li>
              <li>stop using your information in certain situations, such as where it causes you unwarranted distress</li>
              <li>stop sending you promotional messages</li>
            </ul>
            <p>
              A parent or guardian can ask on behalf of a child. We respond to requests for access
              within 30 days, and may need to confirm who you are first.
            </p>
          </LegalSection>

          <LegalSection title="Contact us">
            <p>For any privacy question or request:</p>
            <LegalContact />
            <p>
              If you are not satisfied with our answer, you can contact Jamaica&apos;s{" "}
              <LegalExternalLink href="https://www.oic.gov.jm">
                Office of the Information Commissioner
              </LegalExternalLink>
              .
            </p>
          </LegalSection>

          <LegalSection title="Changes to this policy">
            <p>
              We will update this page if the way we handle information changes, for example if we
              add online forms or giving. The date at the top shows the latest version.
            </p>
          </LegalSection>
    </LegalPage>
  );
}
