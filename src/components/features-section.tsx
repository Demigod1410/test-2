'use client';

import { useState, useEffect, useRef } from 'react';
import type { ElementRef } from 'react';
import { BrainCircuit, Target, LineChart, BotMessageSquare } from 'lucide-react';
import { GlassCard, CardHeader, CardContent } from '@/components/glass-card';

const features = [
  {
    icon: <BrainCircuit className="h-10 w-10 text-accent" />,
    title: 'AI-Powered Insights',
    description: 'Unlock deep audience and market insights to drive your strategy forward with precision.',
  },
  {
    icon: <Target className="h-10 w-10 text-accent" />,
    title: 'Hyper-Targeting',
    description: 'Reach your ideal customer with unparalleled accuracy using our advanced AI targeting algorithms.',
  },
  {
    icon: <LineChart className="h-10 w-10 text-accent" />,
    title: 'Predictive Analytics',
    description: 'Forecast campaign performance and budget needs with our predictive models to maximize ROI.',
  },
  {
    icon: <BotMessageSquare className="h-10 w-10 text-accent" />,
    title: 'Creative Automation',
    description: 'Automatically generate and test ad creatives at scale, ensuring your message always resonates.',
  },
];

const FeatureCard = ({ feature, index }: { feature: (typeof features)[0], index: number }) => {
  const ref = useRef<ElementRef<'div'>>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: 0.1,
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        // eslint-disable-next-line react-hooks/exhaustive-deps
        observer.unobserve(ref.current);
      }
    };
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <GlassCard className="flex flex-col h-full">
        <CardHeader className="flex flex-col items-center text-center gap-4">
          {feature.icon}
          <h3 className="text-2xl font-bold font-headline">{feature.title}</h3>
        </CardHeader>
        <CardContent className="text-center text-muted-foreground">
          <p>{feature.description}</p>
        </CardContent>
      </GlassCard>
    </div>
  );
};


export default function FeaturesSection() {
  return (
    <section id="features" className="w-full py-16 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-4xl md:text-5xl">Powerful Features, Unlocked by AI</h2>
          <p className="mt-4 text-muted-foreground md:text-xl">
            Our platform is packed with features designed to give you a competitive edge.
          </p>
        </div>
        <div className="mx-auto mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <FeatureCard key={index} feature={feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
