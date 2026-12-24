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
  title: "Safeguarding Policy",
  description:
    "How Hope Fellowship Church protects children and vulnerable adults, and how to report a concern.",
};

/*
 * Do not describe a procedure here (background checks, training, check-in,
 * a named safeguarding lead) until church leadership confirms it is in place.
 * Reporting contacts: Child Protection and Family Services Agency (CPFSA).
 */
export default function SafeguardingPage() {
  return (
    <LegalPage
      title="Safeguarding Policy"
      description="Everyone should be safe at church. Here is what we stand for and how to report a concern."
      lastUpdated="December 24, 2026"
      intro={
        <>
          <div className="rounded-[var(--radius-lg)] mb-4 bg-butter p-6 text-midnight sm:p-8">
            <h2 className="text-2xl font-bold">Need help now?</h2>
            <ul className="mt-4 flex flex-col gap-3">
              <li>
                <strong>Immediate danger:</strong>{" "}
                <span>
                  call the police on{" "}
                  <a href="tel:119" className="font-bold underline underline-offset-4">
                    119
                  </a>
                </span>
              </li>
              <li>
                <strong>To report child abuse:</strong>{" "}
                <span>
                  call{" "}
                  <a href="tel:211" className="font-bold underline underline-offset-4">
                    211
                  </a>{" "}
                  at any time, free of charge
                </span>
              </li>
              <li>
                <strong>By WhatsApp:</strong>{" "}
                <a
                  href="https://wa.me/18768782882"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold underline underline-offset-4"
                >
                  876-878-2882
                </a>
              </li>
              <li>
                <strong>By email:</strong>{" "}
                <a
                  href="mailto:report@childprotection.gov.jm"
                  className="break-words font-bold underline underline-offset-4"
                >
                  report@childprotection.gov.jm
                </a>
              </li>
            </ul>
            <p className="mt-4 text-base">
              The 211 line, WhatsApp number and email address belong to Jamaica&apos;s Child
              Protection and Family Services Agency, not to the church.
            </p>
          </div>
          <p>
            {siteConfig.name}{" "}
            believes every person is made in the image of God and deserves to be safe, respected and
            heard. Abuse, neglect, bullying and exploitation have no place in our church.
          </p>
          <p>
            This policy covers children under 18, and adults who may be at greater risk because of
            age, illness, disability or circumstances. It applies to everyone who leads, serves or
            takes part in church life, in person and online.
          </p>
        </>
      }
    >
      <LegalSection title="Our commitments">
        <ul>
          <li>We put the safety of children and vulnerable adults first.</li>
          <li>We listen, and we take every concern seriously.</li>
          <li>We report suspected child abuse to the authorities and cooperate with them.</li>
          <li>We do not investigate abuse ourselves in place of the authorities.</li>
          <li>We never protect a person&apos;s position, or the church&apos;s name, ahead of someone&apos;s safety.</li>
        </ul>
      </LegalSection>

      <LegalSection title="What we expect from everyone">
        <ul>
          <li>Treat every person with dignity and respect.</li>
          <li>Never hit, threaten, shame or harass anyone.</li>
          <li>Never ask a child to keep a secret from their parent or guardian.</li>
          <li>Keep contact with children open and appropriate, including calls and messages.</li>
          <li>Ask a parent or guardian before taking or sharing a close-up photo of their child.</li>
          <li>Speak up if something does not seem right.</li>
        </ul>
      </LegalSection>

      <LegalSection title="If you are worried about a child">
        <p>
          In Jamaica, anyone who suspects that a child is being abused or neglected, or is likely to
          be, must report it. This is the law under the Child Care and Protection Act. You do not
          need proof.
        </p>
        <p>
          Contact the authorities directly using the details at the top of this page. You do not need
          the church&apos;s permission, and telling a church leader does not replace making a report.
        </p>
      </LegalSection>

      <LegalSection title="If you are worried about an adult">
        <p>
          If someone is in danger, call the police on 119. Otherwise, where it is safe, talk with the
          person about what they want to happen and encourage them to get help. You can also speak to
          a church leader.
        </p>
      </LegalSection>

      <LegalSection title="If someone tells you they are being harmed">
        <ul>
          <li>Stay calm, listen and take them seriously.</li>
          <li>Tell them it is not their fault and that they were right to speak.</li>
          <li>Do not promise to keep it secret. Explain that you need to tell someone who can help.</li>
          <li>Do not press for details or confront the person accused.</li>
          <li>Write down what was said as soon as you can, then report it.</li>
        </ul>
      </LegalSection>

      <LegalSection title="Concerns about someone at church">
        <p>
          The same rules apply to everyone, including pastors, leaders and volunteers. If your
          concern is about a church leader, or you do not feel comfortable speaking to us, go
          straight to the authorities.
        </p>
        <p>
          A person accused of abuse should not serve with children or vulnerable adults while the
          matter is being looked into.
        </p>
      </LegalSection>

      <LegalSection title="Privacy">
        <p>
          We share safeguarding concerns only with people who need to know in order to keep someone
          safe, and with the authorities. Our{" "}
          <Link href="/privacy" className={legalLinkClass}>
            Privacy Policy
          </Link>{" "}
          explains more, including how to ask us to remove a photo.
        </p>
      </LegalSection>

      <LegalSection title="Speak to the church">
        <p>
          For questions about this policy, or to raise a concern with us as well as the authorities:
        </p>
        <LegalContact />
      </LegalSection>
    </LegalPage>
  );
}
