import type { Metadata } from "next";
import Nav from "../../../components/sections/Nav";
import PageHero from "../../../components/ui/PageHero";
import ServiceOverview from "../../../components/service/ServiceOverview";
import RelatedProjects from "../../../components/service/RelatedProjects";
import Contact from "../../../components/sections/Contact";
import Footer from "../../../components/sections/Footer";
import Container from "../../../components/ui/Container";
import Eyebrow from "../../../components/ui/Eyebrow";
import Reveal from "../../../components/ui/Reveal";
import GradeLine from "../../../components/ui/GradeLine";
import ServiceCard from "../../../components/ui/ServiceCard";
import { services, concreteServiceSlugs, concreteOverview, getProjectsByService } from "../../../lib/data";
import { getServiceContent } from "../../../lib/audience";
import { siteConfig } from "../../../lib/site-config";
import { media } from "../../../lib/media";
import { breadcrumbJsonLd, serviceJsonLd } from "../../../lib/structured-data";

// Overview page grouping the six concrete services — targets the broad
// "concrete contractor" search that no single service page covers.
// A static route, so it takes precedence over /services/[slug].
const path = "/services/concrete";
const title = concreteOverview.seo!.title!;
const description = concreteOverview.seo!.description!;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: {
    title: `${title} | ${siteConfig.name}`,
    description,
    url: path,
    images: concreteOverview.image ? [{ url: concreteOverview.image }] : undefined,
  },
};

export default function ConcretePage() {
  const concreteServices = concreteServiceSlugs.flatMap((slug) => services.filter((s) => s.slug === slug));
  const concreteProjects = concreteServiceSlugs.flatMap((slug) => getProjectsByService(slug)).slice(0, 4);
  const jsonLd = [
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
      { name: "Concrete", path },
    ]),
    serviceJsonLd(concreteOverview, path),
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Nav />
      <main>
        <PageHero
          eyebrow="Concrete"
          title={title}
          description={concreteOverview.description}
          video={media.hero.default}
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Services", href: "/services" },
            { label: "Concrete" },
          ]}
        />
        <ServiceOverview content={concreteOverview} />

        <section className="relative overflow-hidden bg-ink pb-20 md:pb-28">
          <Container className="relative">
            <Reveal>
              <Eyebrow>Concrete Services</Eyebrow>
              <h2 className="mt-5 max-w-2xl font-display text-3xl font-bold uppercase tracking-tight text-concrete sm:text-4xl">
                What we pour
              </h2>
            </Reveal>

            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {concreteServices.map((service, i) => (
                <ServiceCard
                  key={service.slug}
                  content={getServiceContent(service)}
                  href={`/services/${service.slug}`}
                  slug={service.slug}
                  index={i}
                />
              ))}
            </div>

            <GradeLine className="mt-20" />
          </Container>
        </section>

        <RelatedProjects projects={concreteProjects} serviceName="Concrete" />
        <Contact context={{ sourcePage: "service", location: "Concrete" }} />
      </main>
      <Footer />
    </>
  );
}
