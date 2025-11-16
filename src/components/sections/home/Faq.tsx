'use client';

import { HelpCircle } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const DEFAULT_FAQ = {
  badge: 'FAQ',
  title: 'Frequently Asked Questions',
  description:
    "Everything you need to know about FlowAI and our AI-powered workflow automation platform. Can't find the answer you're looking for? Our support team is here to help.",
  faqs: [
    {
      question: "How does FlowAI's no-code setup work?",
      answer:
        "FlowAI's intuitive drag-and-drop interface allows marketing teams to build complex workflows without any coding knowledge. Simply select triggers, actions, and conditions from our visual builder. Most teams can create their first automation in under 10 minutes.",
    },
    {
      question: "What's included in the free 14-day trial?",
      answer:
        'Your free trial includes full access to all FlowAI features: unlimited workflows, all 500+ integrations, AI-powered suggestions, team collaboration tools, and priority support. No credit card required to start.',
    },
    {
      question: 'How many integrations does FlowAI support?',
      answer:
        'FlowAI connects with over 500 popular marketing tools including HubSpot, Salesforce, Mailchimp, Google Analytics, Slack, Zapier, and many more. Our AI continuously suggests new integration opportunities based on your workflow patterns.',
    },
    {
      question: 'How does the AI-powered suggestion feature work?',
      answer:
        "Our AI analyzes your existing workflows, data patterns, and industry best practices to recommend optimizations, new automation opportunities, and potential bottlenecks. It learns from your team's behavior to provide increasingly personalized suggestions.",
    },
    {
      question: 'What kind of ROI can marketing teams expect?',
      answer:
        'Our customers typically see 40-60% time savings on routine tasks within the first month. Marketing teams report improved lead quality, faster campaign execution, and better data accuracy. Many teams recover their FlowAI investment within 30 days.',
    },
    {
      question: 'Is FlowAI suitable for mid-size marketing teams?',
      answer:
        'Absolutely! FlowAI is designed specifically for growing marketing teams at mid-size companies. We offer scalable pricing, team collaboration features, and the flexibility to grow with your organization without the complexity of enterprise-only solutions.',
    },
  ],
} as const;

type FAQProps = Partial<typeof DEFAULT_FAQ>;

export default function Faq(props: FAQProps) {
  const config = { ...DEFAULT_FAQ, ...props };

  return (
    <section id="faq" className="relative overflow-hidden bg-muted/30 py-20 sm:py-24 lg:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />

      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1.5 text-sm font-medium text-primary">
            <HelpCircle className="size-4" />
            <span data-editable="badge">{config.badge}</span>
          </div>

          <h2
            className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl"
            data-editable="title"
          >
            {config.title}
          </h2>

          <p className="mt-4 text-lg text-muted-foreground" data-editable="description">
            {config.description}
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-3xl">
          <Accordion type="single" collapsible defaultValue="item-0" className="space-y-4">
            {config.faqs.map((faq, idx) => (
              <AccordionItem
                key={idx}
                value={`item-${idx}`}
                className="rounded-xl border bg-card shadow-sm transition-all hover:shadow-md"
              >
                <AccordionTrigger className="px-6 py-5 text-left text-lg font-semibold hover:no-underline [&[data-state=open]]:border-b">
                  <span data-editable={`faqs[${idx}].question`}>{faq.question}</span>
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-6 pt-4">
                  <p
                    className="text-base leading-relaxed text-muted-foreground"
                    data-editable={`faqs[${idx}].answer`}
                  >
                    {faq.answer}
                  </p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
