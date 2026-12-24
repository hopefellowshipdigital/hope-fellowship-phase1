import { visitorConfig } from "@/config/visitor";

export interface VisitorFaqItem {
  question: string;
  answer: string;
}

export const visitorFaqItems: VisitorFaqItem[] = [
  {
    question: "What time does Sunday Worship begin?",
    answer: "Sunday Worship begins at 9:00 AM.",
  },
  {
    question: "Where is Hope Fellowship located?",
    answer: "We're located at 23 Molynes Road, Kingston 10, Jamaica.",
  },
  {
    question: "Do I need to register before attending?",
    answer: "No. You are welcome to attend Sunday Worship without completing an online form.",
  },
  {
    question: "Can I watch the service online?",
    answer:
      "Yes, you can watch online any time. Visit the Watch page for the latest message and service information.",
  },
  {
    question: "How can I contact the church?",
    answer: "You can call, email, or visit our Contact page. We'd love to hear from you.",
  },
  {
    question: "Where can I learn about ministries?",
    answer: "Visit our Ministries page to see the different ways to belong, grow and serve.",
  },
  {
    question: "How can I request prayer?",
    answer: "Visit our Prayer page any time. Our prayer team is here for you.",
  },
  {
    question: "Is there parking?",
    answer: visitorConfig.parkingInformation,
  },
  {
    question: "How can I ask about children or accessibility?",
    answer: "Please contact the church team before your visit so they can provide the latest guidance.",
  },
];
