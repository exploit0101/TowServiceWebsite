import { services } from '@/lib/content';
import { pageMetadata, StructuredBreadcrumbs } from '@/lib/seo';
import { isLive, siteConfig } from '@/lib/site-config';
import { ServiceGrid } from '@/components/service-grid';
import { Breadcrumbs, PageIntro, SafetyNote, NextStep } from '@/components/ui';

export const metadata = pageMetadata('Towing & roadside services in Winnipeg', `Explore Winnipeg towing, jump starts, tire changes, lockouts and fuel delivery. Call ${siteConfig.displayPhone} to discuss your vehicle and get a quote.`, '/services');

export default function ServicesPage() {
  const shown = isLive ? services.filter(service => siteConfig.offers.includes(service.id)) : services;
  return <div className="container subpage"><Breadcrumbs items={[{ label: 'Services' }]}/>
    <PageIntro eyebrow="ONE CALL. THE RIGHT NEXT STEP." title="Towing & roadside services in Winnipeg."><p>{isLive ? 'Call to describe the problem, check availability and get a quote. The team confirms the operator and arrival estimate before service.' : 'Explore the service options below. Call to discuss your vehicle, check availability and request a quote before agreeing to service.'}</p></PageIntro>
    <ServiceGrid items={shown} includeCallCard/>
    <SafetyNote/><NextStep/>
    <StructuredBreadcrumbs items={[{ name: 'Services', path: '/services' }]}/>
  </div>;
}
