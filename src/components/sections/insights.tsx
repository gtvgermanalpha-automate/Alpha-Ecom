import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { buttonLabels, insights, sectionCopy } from "@/lib/content";
import { Section } from "@/components/shared/section";
import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { BlogCard } from "@/components/shared/blog-card";
import { Carousel } from "@/components/shared/carousel";
import { Button } from "@/components/ui/button";

/** Home page: the articles as a carousel that runs off the right edge of the page. */
export function Insights() {
  return (
    <Section tone="luster" bare className="deco-field overflow-x-clip">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            align="left"
            eyebrow={sectionCopy.insights.eyebrow}
            title={sectionCopy.insights.title}
            description={sectionCopy.insights.description}
            className="max-w-2xl"
          />
          <Button asChild variant="outline" className="shrink-0 self-start sm:self-auto">
            <Link href="/blog">
              {buttonLabels.viewAllArticles} <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>
      </Container>

      <Reveal className="mt-4">
        <Carousel label={sectionCopy.insights.title}>
          {insights.map((post) => (
            <BlogCard key={post.slug} post={post} compact />
          ))}
        </Carousel>
      </Reveal>
    </Section>
  );
}
