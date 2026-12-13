import { Head } from '@inertiajs/react';
import PublicLayout from '../../Layouts/PublicLayout';
import HeroSlider from '../../Components/Public/HeroSlider';
import TrustBadges from '../../Components/Public/TrustBadges';
import AboutSection from '../../Components/Public/AboutSection';
import ProductSection from '../../Components/Public/ProductSection';
import IndustrySolutions from '../../Components/Public/IndustrySolutions';
import ManufacturingProcess from '../../Components/Public/ManufacturingProcess';
import ProjectSection from '../../Components/Public/ProjectSection';
import WhyChooseUs from '../../Components/Public/WhyChooseUs';
import ClienteleSection from '../../Components/Public/ClienteleSection';
import NewsSection from '../../Components/Public/NewsSection';
import DownloadResources from '../../Components/Public/DownloadResources';
import ContactSection from '../../Components/Public/ContactSection';

export default function Home({
    siteName,
    slides,
    trustBadges,
    about,
    products,
    solutions,
    manufacturingSteps,
    projects,
    whyChooseUs,
    clients,
    news,
    resources,
    contact,
}) {
    return (
        <PublicLayout>
            <Head title={`${siteName} - Transformer Manufacturer`} />
            <HeroSlider slides={slides} />
            <TrustBadges badges={trustBadges} />
            <AboutSection about={about} />
            <ProductSection products={products} />
            <IndustrySolutions solutions={solutions} />
            <ManufacturingProcess steps={manufacturingSteps} />
            <ProjectSection projects={projects} />
            <WhyChooseUs items={whyChooseUs} />
            <ClienteleSection clients={clients} />
            <NewsSection news={news} />
            <DownloadResources resources={resources} />
            <ContactSection contact={contact} />
        </PublicLayout>
    );
}
