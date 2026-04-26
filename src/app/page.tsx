"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import HeroSplitTestimonial from '@/components/sections/hero/HeroSplitTestimonial';
import MetricCardThree from '@/components/sections/metrics/MetricCardThree';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import MediaAbout from '@/components/sections/about/MediaAbout';
import TestimonialCardFifteen from '@/components/sections/testimonial/TestimonialCardFifteen';
import { CheckCircle, Heart, Sparkles } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="bounce-effect"
        defaultTextAnimation="entrance-slide"
        borderRadius="soft"
        contentWidth="medium"
        sizing="medium"
        background="noiseDiagonalGradient"
        cardStyle="subtle-shadow"
        primaryButtonStyle="diagonal-gradient"
        secondaryButtonStyle="glass"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        { name: "Home", id: "hero" },
        { name: "About", id: "about" },
        { name: "Collection", id: "products" },
        { name: "Contact", id: "contact" },
      ]}
      brandName="SRI JANA PRIYA CLOTH SALES"
      button={{ text: "Enquire Now" }}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitTestimonial
      background={{ variant: "sparkles-gradient" }}
      title="Sri Jana Priya Cloth Sales"
      description="Exquisite sarees that celebrate the heritage of Indian handlooms. Elegance, craftsmanship, and tradition woven into every piece."
      testimonials={[
          { name: "Sita M", handle: "@sita_m", testimonial: "The collection is unmatched, every drape tells a story of tradition.", rating: 5 },
          { name: "Praveen W", handle: "@praveen_w", testimonial: "Authentic quality and beautiful designs, always my go-to boutique.", rating: 5 }
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/beautiful-young-woman-wearing-sari_23-2149502967.jpg"
      imageAlt="Traditional Saree"
      mediaAnimation="blur-reveal"
    />
  </div>

  <div id="about" data-section="about">
      <MediaAbout
      title="Heritage of Quality"
      description="We pride ourselves on providing the finest textiles to our community. With over two decades of experience, we ensure that every customer experiences the luxury of authentic Indian craftsmanship."
      imageSrc="http://img.b2bpic.net/free-photo/bearded-young-man-choosing-shirt-hanging-rail-shop_23-2148175705.jpg"
      imageAlt="Showroom View"
      useInvertedBackground={false}
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardFour
      animationType="slide-up"
      textboxLayout="split"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={true}
      title="Featured Collection"
      description="Explore our handpicked range of silks, handlooms, and designer sarees."
      products={[
        { id: "1", name: "Banarasi Silk", variant: "Festive", price: "₹4,500", imageSrc: "http://img.b2bpic.net/free-photo/beautiful-young-woman-wearing-sari_23-2149502992.jpg" },
        { id: "2", name: "Kanchipuram Silk", variant: "Traditional", price: "₹6,200", imageSrc: "http://img.b2bpic.net/free-photo/tender-indian-girl-saree-with-violet-lips-make-up-posed-field-sunset-fashionable-india-model_627829-6070.jpg" },
        { id: "3", name: "Floral Organza", variant: "Designer", price: "₹3,800", imageSrc: "http://img.b2bpic.net/free-photo/young-indian-woman-wearing-sari_23-2149400883.jpg" }
      ]}
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardThree
      animationType="blur-reveal"
      title="Quality Guaranteed"
      description="Our commitment to excellence makes us the preferred choice in the region."
      metrics={[
        { id: "1", icon: CheckCircle, title: "Pure Quality", value: "100%" },
        { id: "2", icon: Heart, title: "Happy Customers", value: "5000+" },
        { id: "3", icon: Sparkles, title: "Designs", value: "500+" }
      ]}
      textboxLayout="default"
      useInvertedBackground={false}
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFifteen
        testimonial="My family has been shopping with Sri Jana Priya for years. The quality of their sarees is simply exceptional."
        rating={5}
        author="Ananya R."
        avatars={[{ src: "http://img.b2bpic.net/free-photo/portrait-young-woman-wearing-tradition-sari-garment_52683-90221.jpg", alt: "Customer" }]}
        ratingAnimation="slide-up"
        avatarsAnimation="slide-up"
        useInvertedBackground={true}
      />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      title="Help & Info"
      description="Answers to common questions regarding our collections and services."
      faqs={[
        { id: "1", title: "Store Hours", content: "Open Monday-Saturday, 9:30 AM to 8:30 PM." },
        { id: "2", title: "Location", content: "Market Center, Srirampuram, Gudivada." }
      ]}
      faqsAnimation="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      tag="Contact"
      title="Visit Us Today"
      description="We look forward to seeing you at our store. Follow our latest updates for new stock alerts."
      onSubmit={(email) => console.log(email)}
      useInvertedBackground={true}
      background={{ variant: "plain" }}
      imageSrc="http://img.b2bpic.net/free-photo/city-background-panoramic-view_23-2148892904.jpg"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseCard
      logoText="SRI JANA PRIYA"
      columns={[
        { title: "Quick Links", items: [{ label: "Home", href: "#hero" }, { label: "Collection", href: "#products" }] },
        { title: "Support", items: [{ label: "FAQ", href: "#faq" }, { label: "Contact", href: "#contact" }] }
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}