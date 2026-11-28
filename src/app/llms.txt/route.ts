import { NextResponse } from 'next/server';

export async function GET() {
  const markdownSummary = `# NetworkUp

> NetworkUp is an enterprise-grade, cloud-native LinkedIn automation and B2B lead generation platform. It empowers sales teams, agencies, recruiters, founders, and marketers to discover high-intent prospects, build personalized multi-step outreach sequences, and manage multi-account conversations in a unified smart inbox—all with dedicated residential proxy pinning and 100% cloud safety.

NetworkUp operates entirely in the cloud without browser extensions, ensuring zero local downtime, dedicated residential proxy pinning, and enterprise-grade account safety. It includes AI-powered profile analysis for hyper-relevant icebreakers, predictive campaign simulations, automated follow-up cadences, and unified multi-account inbox management (Convobox).

## Core Products & Capabilities

- [All Features](https://networkup.io/product/features): Overview of all LinkedIn automation and outreach features.
- [AI Lead Finder](https://networkup.io/product/lead): B2B prospect discovery with ICP fit scoring, buying signal detection, and 1-click list export.
- [Outreach Automation](https://networkup.io/product/outreach): Multi-step LinkedIn outreach cadences, smart warmup, and AI-personalized connection notes.
- [Convobox Unified Inbox](https://networkup.io/product/convobox): Multi-account LinkedIn inbox management with AI intent tagging and collision prevention.
- [Campaign Sequence Builder](https://networkup.io/product/campaigns): Visual drag-and-drop campaign canvas with conditional branching and multi-sender pooling.
- [AI Capabilities](https://networkup.io/ai-features): Context-aware message generation, predictive campaign simulation, and 24/7 account health monitoring.

## Solutions by Persona & Team

- [Sales Teams](https://networkup.io/solutions/sales-team): Supercharge SDR outbound pipeline, prevent rep collisions, and integrate with CRM.
- [Lead Generation Agencies](https://networkup.io/solutions/agencies): Manage multiple client accounts with isolated proxy pools and white-label reporting.
- [Recruiters & Executive Search](https://networkup.io/solutions/recruiters): Source passive candidates and automate personalized recruiting outreach at scale.
- [Startup Founders & GTM Teams](https://networkup.io/solutions/startups): Scale founder-led sales and validate customer personas without hiring SDRs.
- [Marketing & Demand Generation](https://networkup.io/solutions/marketing-team): Execute Account-Based Marketing (ABM) on LinkedIn to lower customer acquisition costs.

## Comparisons & Alternatives

- [Full Comparison Matrix](https://networkup.io/compare/compare-all): Side-by-side comparison of NetworkUp vs. top LinkedIn automation tools.
- [NetworkUp vs. Waalaxy](https://networkup.io/compare/waalaxy): Cloud-native architecture with dedicated residential proxies vs. extension-based automation.
- [NetworkUp vs. Heyreach](https://networkup.io/compare/heyreach): Built-in AI lead discovery, ICP fit scoring, and buying signal detection vs. Heyreach.
- [NetworkUp vs. Apollo.io](https://networkup.io/compare/apollo): Cloud-safe LinkedIn execution and conversational inbox triage vs. database exports.
- [NetworkUp vs. Lemlist](https://networkup.io/compare/lemlist): LinkedIn-first multi-account sales acceleration vs. email-focused automation.
- [NetworkUp vs. Expandi](https://networkup.io/compare/expandi): Modern AI personalization and predictive campaign simulation vs. Expandi.
- [NetworkUp vs. Dripify](https://networkup.io/compare/dripify): True cloud execution with zero extension risk and AI intent classification vs. Dripify.
- [NetworkUp vs. Sales Navigator](https://networkup.io/compare/sales-navigator): Automating the execution and follow-up layer that LinkedIn leaves manual.

## Pricing & Commercial Plans

- [Pricing Plans](https://networkup.io/pricing): Details on Starter ($21/mo), Growth ($59/mo), and Enterprise ($129/mo) plans with 14-day free trials.

## Documentation & Developer Resources

- [API Documentation](https://networkup.io/resources/api-documentation): REST API endpoints and webhooks for CRM sync, lead enrichment, and campaign triggers.
- [Product Guides & Manual](https://networkup.io/resources/guides): Step-by-step tutorials on launching campaigns, managing safety settings, and connecting accounts.
- [Blog & Outreach Playbooks](https://networkup.io/resources/blog): Strategies for B2B lead generation, copy optimization, and LinkedIn prospecting.
- [Help Center & FAQs](https://networkup.io/resources/help-center): Frequently asked questions, troubleshooting, and support guides.

## Company & Legal

- [About Us](https://networkup.io/aboutus): About NetworkUp and WhiterApps.
- [Contact Us](https://networkup.io/company/contact-us): Get in touch with our sales and customer support teams.
- [Privacy Policy](https://networkup.io/company/privacy-policy): Platform data privacy practices and compliance (GDPR, CCPA).
- [Terms & Conditions](https://networkup.io/company/terms-and-conditions): Terms of service and commercial agreement.

## Optional

- [Full LLM Reference Documentation](https://networkup.io/llms-full.txt): Comprehensive technical specifications, feature descriptions, and architecture deep dive.
`;

  return new NextResponse(markdownSummary, {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Cache-Control': 'public, max-age=86400',
    },
  });
}
