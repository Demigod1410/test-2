import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="w-full pt-20 md:pt-24 lg:pt-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col justify-center space-y-6">
            <h1 className="text-4xl font-headline font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
              Unleash Advertising Superpowers with AI
            </h1>
            <p className="max-w-[600px] text-muted-foreground md:text-xl">
              ADmyBRAND AI Suite is your all-in-one platform for creating, managing, and optimizing ad campaigns that deliver exceptional results.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg">
                <Link href="#pricing">Start Your Free Trial</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="#features">Explore Features</Link>
              </Button>
            </div>
            <div className="flex items-center space-x-4 text-sm text-muted-foreground mt-4">
              <div className="flex items-center gap-1">
                <CheckCircle className="h-4 w-4 text-accent" />
                <span>No credit card required</span>
              </div>
              <div className="flex items-center gap-1">
                <CheckCircle className="h-4 w-4 text-accent" />
                <span>14-day free trial</span>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-center">
            <Image
              src="https://placehold.co/1200x800.png"
              width={1200}
              height={800}
              alt="Hero Image"
              className="rounded-xl shadow-2xl"
              data-ai-hint="abstract technology"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
