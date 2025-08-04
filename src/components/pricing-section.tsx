import { Button } from "@/components/ui/button";
import { GlassCard, CardHeader, CardContent, CardFooter, CardTitle, CardDescription } from "@/components/glass-card";
import { Check } from "lucide-react";

const pricingPlans = [
  {
    name: "Basic",
    price: "$49",
    description: "For individuals and small teams getting started.",
    features: ["AI-Powered Insights", "Basic Ad Automation", "Standard Reporting", "Email Support"],
    isPopular: false,
  },
  {
    name: "Pro",
    price: "$99",
    description: "For growing businesses that need more power and scale.",
    features: ["Everything in Basic", "Hyper-Targeting AI", "Predictive Analytics", "Advanced Reporting", "Priority Support"],
    isPopular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "For large organizations with custom needs.",
    features: ["Everything in Pro", "Creative Automation", "Dedicated Account Manager", "API Access", "Custom Integrations"],
    isPopular: false,
  },
];

export default function PricingSection() {
  return (
    <section id="pricing" className="w-full py-16 md:py-24 lg:py-32 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-4xl md:text-5xl">Flexible Pricing for Teams of All Sizes</h2>
          <p className="mt-4 text-muted-foreground md:text-xl">
            Choose a plan that scales with your business.
          </p>
        </div>
        <div className="mx-auto mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {pricingPlans.map((plan) => (
            <GlassCard key={plan.name} className={`flex flex-col ${plan.isPopular ? 'border-primary' : ''}`}>
              {plan.isPopular && (
                <div className="bg-primary text-primary-foreground text-sm font-bold py-1 px-4 rounded-t-lg -mb-px text-center">
                  Most Popular
                </div>
              )}
              <CardHeader className="text-center">
                <CardTitle className="text-3xl font-bold font-headline">{plan.name}</CardTitle>
                <CardDescription>{plan.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <div className="text-center mb-6">
                  <span className="text-5xl font-bold">{plan.price}</span>
                  {plan.name !== "Enterprise" && <span className="text-muted-foreground">/month</span>}
                </div>
                <ul className="space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3">
                      <Check className="h-5 w-5 text-accent flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button className="w-full" size="lg" variant={plan.isPopular ? 'default' : 'outline'}>
                  {plan.name === 'Enterprise' ? 'Contact Sales' : 'Get Started'}
                </Button>
              </CardFooter>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
