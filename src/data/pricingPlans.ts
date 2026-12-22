export interface PricingFeatureGroup {
    name: string;
    subFeatures: { text: string }[];
}

export interface PricingPlan {
    name: string;
    subtitle: string;
    monthlyPrice: string;
    annualPrice: string;
    annualSavings: string;
    monthlyAllowance: string;
    features: PricingFeatureGroup[];
    buttonText: string;
    popular: boolean;
}

export const pricingPlans: PricingPlan[] = [
    {
        name: "Starter",
        subtitle: "Perfect for individuals.",
        monthlyPrice: "21",
        annualPrice: "199",
        annualSavings: "Save 21%",
        monthlyAllowance: "1,000 Credits",
        features: [
            {
                name: "Account Management",
                subFeatures: [
                    { text: "1 LinkedIn Account" },
                    { text: "1 Active Campaign" },
                ],
            },
            {
                name: "AI & Outreach",
                subFeatures: [
                    { text: "AI Outreach Writer" },
                    { text: "Multi-step Campaign Builder" },
                    { text: "Prospect Discovery" },
                    { text: "AI Content Generation (Free)" },
                ],
            },
            {
                name: "Platform",
                subFeatures: [
                    { text: "Basic Campaign Analytics" },
                    { text: "Database Export" },
                    { text: "Lead Extractor" },
                    { text: "Post Engagement Automation" },
                ],
            },
        ],
        buttonText: "Get Started",
        popular: false,
    },
    {
        name: "Growth",
        subtitle: "For professional sales teams.",
        monthlyPrice: "59",
        annualPrice: "559",
        annualSavings: "Save 21%",
        monthlyAllowance: "3,000 Credits",
        features: [
            {
                name: "Account Management",
                subFeatures: [
                    { text: "3 LinkedIn Accounts" },
                    { text: "Unlimited Campaigns" },
                ],
            },
            {
                name: "AI & Automation",
                subFeatures: [
                    { text: "AI Outreach Writer" },
                    { text: "Advanced AI Personalization" },
                    { text: "Sequence Branching" },
                    { text: "AI Content Generation (Free)" },
                ],
            },
            {
                name: "Platform",
                subFeatures: [
                    { text: "Unified Inbox" },
                    { text: "Campaign Analytics" },
                    { text: "Integrations & API Access" },
                    { text: "Database Export" },
                    { text: "Lead Extractor" },
                    { text: "Post Engagement Automation" },
                ],
            },
        ],
        buttonText: "Start Free Trial",
        popular: true,
    },
    {
        name: "Enterprise",
        subtitle: "For organizations at scale.",
        monthlyPrice: "129",
        annualPrice: "1,239",
        annualSavings: "Save 20%",
        monthlyAllowance: "8,000 Credits",
        features: [
            {
                name: "Account Management",
                subFeatures: [
                    { text: "7 LinkedIn Accounts" },
                    { text: "Unlimited Campaigns" },
                ],
            },
            {
                name: "AI & Automation",
                subFeatures: [
                    { text: "AI Outreach Writer" },
                    { text: "Advanced AI Personalization" },
                    { text: "Sequence Branching" },
                    { text: "Custom AI Workflows" },
                    { text: "AI Health Monitoring" },
                    { text: "AI Content Generation (Free)" },
                ],
            },
            {
                name: "Platform",
                subFeatures: [
                    { text: "Unified Inbox" },
                    { text: "Campaign Analytics" },
                    { text: "Integrations & API Access" },
                    { text: "Database Export" },
                    { text: "Lead Extractor" },
                    { text: "Post Engagement Automation" },
                ],
            },
            {
                name: "Security & Support",
                subFeatures: [
                    { text: "SSO / SAML Authentication" },
                    { text: "Dedicated Success Manager" },
                ],
            },
        ],
        buttonText: "Get Started",
        popular: false,
    },
];

export interface CreditUsageItem {
    label: string;
    value: string;
    isFree?: boolean;
}

export const creditUsageItems: CreditUsageItem[] = [
    { label: "Database Export", value: "2 credits per contact" },
    { label: "Lead Extractor", value: "1 credit per extracted lead" },
    { label: "Post Engagement – Message", value: "1 credit per message" },
    { label: "Post Engagement – Comment", value: "1 credit per comment" },
    { label: "AI Content Generation", value: "FREE", isFree: true },
    { label: "Campaign Creation", value: "FREE", isFree: true },
    { label: "Campaign Management", value: "FREE", isFree: true },
];
