import type { IPricing } from "../types";

export const pricingData: IPricing[] = [
    {
        name: "Basic",
        price: 29,
        period: "month",
        features: [
            "50 AI thumbnails per month",
            "Basic templates",
            "Standard resolution ",
            "No watermarks",
            "Email support"
        ],
        mostPopular: false
    },
    {
        name: "Pro",
        price: 79,
        period: "month",
        features: [
            "Unlimited AI thumbnails",
            "Premium templates",
            "4k template",
            "A/B testing tools",
            "Priority support",
            "Custom fonts",
            "Brand kit analysis"
        ],
        mostPopular: true
    },
    {
        name: "Enterprise",
        price: 199,
        period: "month",
        features: [
            "Everything in pro ",
            "Api access",
            "Team collaborations",
            "Custom branding",
            "Dedicated account manager"
        ],
        mostPopular: false
    }
];