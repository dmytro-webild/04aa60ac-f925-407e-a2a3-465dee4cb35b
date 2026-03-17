"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleCentered from "@/components/navbar/NavbarStyleCentered/NavbarStyleCentered";
import HeroBillboardGallery from "@/components/sections/hero/HeroBillboardGallery";
import ProductCardFour from "@/components/sections/product/ProductCardFour";
import MediaAbout from "@/components/sections/about/MediaAbout";
import FeatureCardThree from "@/components/sections/feature/featureCardThree/FeatureCardThree";
import TeamCardOne from "@/components/sections/team/TeamCardOne";
import MetricCardThree from "@/components/sections/metrics/MetricCardThree";
import TestimonialCardFive from "@/components/sections/testimonial/TestimonialCardFive";
import ContactCTA from "@/components/sections/contact/ContactCTA";
import FooterSimple from "@/components/sections/footer/FooterSimple";
import { Award, CheckCircle, Clock, Crown, DollarSign, Home, MessageSquare, Phone, Sparkles, TrendingUp, Users } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="hover-magnetic"
      defaultTextAnimation="entrance-slide"
      borderRadius="pill"
      contentWidth="mediumSmall"
      sizing="mediumLarge"
      background="none"
      cardStyle="glass-elevated"
      primaryButtonStyle="primary-glow"
      secondaryButtonStyle="radial-glow"
      headingFontWeight="medium"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleCentered
          brandName="Prestige Properties"
          navItems={[
            { name: "Properties", id: "products" },
            { name: "About", id: "about" },
            { name: "Services", id: "features" },
            { name: "Team", id: "team" },
            { name: "Testimonials", id: "testimonials" }
          ]}
          button={{ text: "Schedule Viewing", href: "#contact" }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboardGallery
          title="Discover Your Dream Luxury Home"
          description="Explore the most exclusive properties in prime locations. From stunning penthouses to sprawling estates, we showcase the finest luxury real estate curated for discerning buyers."
          tag="Premium Properties"
          tagIcon={Crown}
          tagAnimation="slide-up"
          buttons={[
            { text: "View Properties", href: "#products" },
            { text: "Schedule Consultation", href: "#contact" }
          ]}
          buttonAnimation="slide-up"
          mediaItems={[
            { imageSrc: "http://img.b2bpic.net/free-photo/modern-exterior-urban-view_23-2149091989.jpg", imageAlt: "Luxury penthouse with city skyline view" },
            { imageSrc: "http://img.b2bpic.net/free-photo/neoclassical-pavilion-parc-del-laberint-de-horta_1398-2204.jpg", imageAlt: "Grand luxury mansion exterior" },
            { imageSrc: "http://img.b2bpic.net/free-photo/nature-holiday-travel-relaxation-resort_1203-5032.jpg", imageAlt: "Waterfront luxury villa" },
            { imageSrc: "http://img.b2bpic.net/free-photo/amazing-gardens-luxury-hotel-sunset-bodrum-turkey_627829-7146.jpg", imageAlt: "Luxury estate with manicured gardens" },
            { imageSrc: "http://img.b2bpic.net/free-photo/contemporary-living-room_1150-12613.jpg", imageAlt: "Elegant luxury home interior" },
            { imageSrc: "http://img.b2bpic.net/free-photo/elderly-woman-checking-website-stock-find-items-store-mall_482257-88626.jpg", imageAlt: "Luxury property collection showcase" }
          ]}
          mediaAnimation="slide-up"
          background={{ variant: "plain" }}
        />
      </div>

      <div id="products" data-section="products">
        <ProductCardFour
          title="Exclusive Properties"
          description="Hand-selected luxury homes that represent the pinnacle of architectural excellence and lifestyle sophistication. Each property is vetted for quality, location, and investment potential."
          tag="Featured Listings"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          buttons={[{ text: "View All Properties", href: "#" }]}
          buttonAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          gridVariant="bento-grid"
          animationType="blur-reveal"
          products={[
            { id: "modern-villa", name: "Modern Villa Estate", price: "$8,500,000", variant: "5 BR, 6 BA", imageSrc: "http://img.b2bpic.net/free-photo/outdoor-swimming-pool_74190-7301.jpg?_wi=1", imageAlt: "Modern luxury villa" },
            { id: "penthouse-suite", name: "Downtown Penthouse", price: "$5,200,000", variant: "4 BR, 3.5 BA", imageSrc: "http://img.b2bpic.net/free-photo/wide-view-frankfurt-from-skyscraper-sunset-germany_1268-20932.jpg?_wi=1", imageAlt: "Luxury penthouse suite" },
            { id: "historic-estate", name: "Historic Estate Manor", price: "$12,000,000", variant: "8 BR, 7 BA", imageSrc: "http://img.b2bpic.net/free-photo/national-bank-romania_1268-14718.jpg?_wi=1", imageAlt: "Historic luxury estate" }
          ]}
        />
      </div>

      <div id="about" data-section="about">
        <MediaAbout
          title="About Prestige Properties"
          description="With over 25 years of expertise in luxury real estate, we have established ourselves as the leading authority in high-end property sales and acquisitions. Our dedicated team combines market knowledge, industry connections, and personalized service to deliver exceptional results for our clients."
          tag="Industry Leaders"
          tagIcon={Award}
          tagAnimation="slide-up"
          buttons={[{ text: "Learn More", href: "#" }]}
          buttonAnimation="slide-up"
          imageSrc="http://img.b2bpic.net/free-photo/wide-low-angle-grayscale-shot-buildings-with-windows-each-other_181624-2235.jpg"
          imageAlt="Prestige Properties luxury office interior"
          useInvertedBackground={false}
        />
      </div>

      <div id="features" data-section="features">
        <FeatureCardThree
          title="Our Premium Services"
          description="Comprehensive real estate services tailored to meet the sophisticated needs of luxury property buyers and sellers."
          tag="What We Offer"
          tagIcon={CheckCircle}
          tagAnimation="slide-up"
          buttons={[{ text: "Explore Services", href: "#" }]}
          buttonAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          features={[
            { id: "service-buying", title: "Luxury Property Buying", description: "Access to exclusive off-market listings and private sales. Our agents provide white-glove service from property selection through closing.", imageSrc: "http://img.b2bpic.net/free-photo/outdoor-swimming-pool_74190-7301.jpg?_wi=2", imageAlt: "Luxury buying service" },
            { id: "service-selling", title: "Strategic Property Selling", description: "Maximum exposure through global marketing channels and private networks. We achieve premium prices for our clients' properties.", imageSrc: "http://img.b2bpic.net/free-photo/wide-view-frankfurt-from-skyscraper-sunset-germany_1268-20932.jpg?_wi=2", imageAlt: "Property selling service" },
            { id: "service-investment", title: "Investment Advisory", description: "Expert guidance on real estate investment opportunities, market trends, and portfolio diversification in luxury markets.", imageSrc: "http://img.b2bpic.net/free-photo/national-bank-romania_1268-14718.jpg?_wi=2", imageAlt: "Investment advisory service" }
          ]}
        />
      </div>

      <div id="team" data-section="team">
        <TeamCardOne
          title="Meet Our Expert Team"
          description="Our team of seasoned luxury real estate professionals brings unparalleled expertise, exclusive market access, and a commitment to delivering exceptional results."
          tag="Leadership"
          tagIcon={Users}
          tagAnimation="slide-up"
          buttons={[{ text: "Contact Our Team", href: "#contact" }]}
          buttonAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          members={[
            { id: "victoria-chen", name: "Victoria Chen", role: "Chief Executive Officer & Founder", imageSrc: "http://img.b2bpic.net/free-photo/smiling-homosexual-man-official-suit-looking-camera-close-up-shot-happy-gay-getting-dressed-wedding-ceremony-standing-hotel-room-with-his-partner-background-love-emotion-concept_74855-22675.jpg", imageAlt: "Victoria Chen, CEO" },
            { id: "michael-rothschild", name: "Michael Rothschild", role: "Senior Vice President, Sales", imageSrc: "http://img.b2bpic.net/free-photo/portrait-happy-woman-black-jacket-happy-short-haired-girl-dark-suit-widely-sincerely-smiles-isolated-background_197531-18508.jpg", imageAlt: "Michael Rothschild" },
            { id: "sarah-martinez", name: "Sarah Martinez", role: "Director of Client Relations", imageSrc: "http://img.b2bpic.net/free-photo/mature-blonde-business-woman-work_23-2149100293.jpg", imageAlt: "Sarah Martinez" }
          ]}
        />
      </div>

      <div id="metrics" data-section="metrics">
        <MetricCardThree
          title="Our Track Record"
          description="Proven excellence in luxury real estate transactions, backed by decades of market leadership and client satisfaction."
          tag="By The Numbers"
          tagIcon={TrendingUp}
          tagAnimation="slide-up"
          buttons={[{ text: "View Case Studies", href: "#" }]}
          buttonAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="slide-up"
          metrics={[
            { id: "metric-sales", icon: Home, title: "Properties Sold", value: "500+" },
            { id: "metric-volume", icon: DollarSign, title: "Total Transaction Value", value: "$2.3B" },
            { id: "metric-clients", icon: Users, title: "Satisfied Clients", value: "1,200+" },
            { id: "metric-years", icon: Clock, title: "Years of Experience", value: "25+" }
          ]}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardFive
          title="Client Success Stories"
          description="Hear from our satisfied clients about their experiences with Prestige Properties and how we exceeded their expectations."
          tag="Testimonials"
          tagIcon={MessageSquare}
          tagAnimation="slide-up"
          buttons={[{ text: "Share Your Story", href: "#contact" }]}
          buttonAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          testimonials={[
            { id: "testimonial-andrew-thompson", name: "Andrew Thompson", date: "2024", title: "Exceptional Service", quote: "Prestige Properties helped us acquire our dream property in record time. Their attention to detail and market expertise were instrumental in securing the perfect investment.", tag: "Buyer", avatarSrc: "http://img.b2bpic.net/free-photo/young-beautiful-girl-sitting-cafe_176420-5923.jpg", avatarAlt: "Andrew Thompson" },
            { id: "testimonial-isabella-rossi", name: "Isabella Rossi", date: "2024", title: "Outstanding Professionalism", quote: "The team at Prestige Properties exceeded all my expectations. They sold my property at an incredible price and handled all negotiations with absolute professionalism.", tag: "Seller", avatarSrc: "http://img.b2bpic.net/free-photo/attractive-blonde-girl-tulle-skirt-having-fun-stairs-she-is-smiling-down_197531-617.jpg", avatarAlt: "Isabella Rossi" },
            { id: "testimonial-james-kumar", name: "James Kumar", date: "2023", title: "Expert Market Knowledge", quote: "Their deep understanding of the luxury market and exclusive access to off-market listings was invaluable. I found exactly what I was looking for.", tag: "Buyer", avatarSrc: "http://img.b2bpic.net/free-photo/full-shot-woman-vacation_23-2149204469.jpg", avatarAlt: "James Kumar" },
            { id: "testimonial-sophia-anderson", name: "Sophia Anderson", date: "2023", title: "Trusted Partnership", quote: "We've worked with Prestige Properties for multiple acquisitions. Their integrity, discretion, and results make them our trusted partners in all real estate matters.", tag: "Buyer", avatarSrc: "http://img.b2bpic.net/free-photo/medium-shot-beautiful-woman_23-2148352570.jpg", avatarAlt: "Sophia Anderson" }
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactCTA
          tag="Get Started"
          tagIcon={Phone}
          tagAnimation="slide-up"
          title="Begin Your Luxury Real Estate Journey"
          description="Contact our team today to schedule a private consultation and discover your next exceptional property or learn about selling opportunities."
          buttons={[
            { text: "Schedule Consultation", href: "mailto:hello@prestigeproperties.com" },
            { text: "Call Us: (555) 123-4567", href: "tel:+15551234567" }
          ]}
          buttonAnimation="slide-up"
          useInvertedBackground={false}
          background={{ variant: "plain" }}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterSimple
          columns={[
            {
              title: "Company",              items: [
                { label: "About Us", href: "#about" },
                { label: "Our Team", href: "#team" },
                { label: "Services", href: "#features" },
                { label: "Properties", href: "#products" }
              ]
            },
            {
              title: "Resources",              items: [
                { label: "Buyer's Guide", href: "#" },
                { label: "Seller's Guide", href: "#" },
                { label: "Market Reports", href: "#" },
                { label: "Investment Tips", href: "#" }
              ]
            },
            {
              title: "Connect",              items: [
                { label: "Contact Us", href: "#contact" },
                { label: "Schedule Viewing", href: "#contact" },
                { label: "Newsletter", href: "#" },
                { label: "Social Media", href: "#" }
              ]
            },
            {
              title: "Legal",              items: [
                { label: "Privacy Policy", href: "#" },
                { label: "Terms of Service", href: "#" },
                { label: "Cookie Policy", href: "#" },
                { label: "Disclaimer", href: "#" }
              ]
            }
          ]}
          bottomLeftText="© 2024 Prestige Properties. All rights reserved."
          bottomRightText="Luxury Real Estate Excellence"
        />
      </div>
    </ThemeProvider>
  );
}
