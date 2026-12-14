import { Head } from '@inertiajs/react';
import PublicLayout from '../../Layouts/PublicLayout';
import HeroSlider from '../../Components/Public/HeroSlider';
import AboutSection from '../../Components/Public/AboutSection';
import FounderMessage from '../../Components/Public/FounderMessage';
import WhatWeHave from '../../Components/Public/WhatWeHave';
import VideoGallery from '../../Components/Public/VideoGallery';
import WhyChooseUs from '../../Components/Public/WhyChooseUs';
import ProjectSection from '../../Components/Public/ProjectSection';
import ClienteleSection from '../../Components/Public/ClienteleSection';

export default function Home({
    siteName,
    slides,
    about,
    founderMessage,
    categories,
    projects,
    videos,
    whyChooseUs,
    clients,
}) {
    return (
        <PublicLayout transparentHeader>
            <Head title={`${siteName} - Electrical Power Products & Services`} />
            <HeroSlider slides={slides} />
            <AboutSection about={about} />
            <FounderMessage founder={founderMessage} />
            <WhatWeHave categories={categories} />
            <VideoGallery videos={videos} />
            <WhyChooseUs items={whyChooseUs} />
            <ProjectSection projects={projects} />
            <ClienteleSection clients={clients} />
        </PublicLayout>
    );
}
