"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import HeroSplitKpi from '@/components/sections/hero/HeroSplitKpi';
import MetricCardOne from '@/components/sections/metrics/MetricCardOne';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import SplitAbout from '@/components/sections/about/SplitAbout';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';
import { CheckCircle, Heart, Sparkles } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="bounce-effect"
        defaultTextAnimation="entrance-slide"
        borderRadius="soft"
        contentWidth="smallMedium"
        sizing="medium"
        background="fluid"
        cardStyle="subtle-shadow"
        primaryButtonStyle="double-inset"
        secondaryButtonStyle="layered"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Collection",
          id: "products",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="SRI JANAPRIYA"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitKpi
      background={{
        variant: "gradient-bars",
      }}
      title="Timeless Elegance, Every Thread"
      description="Sri Janapriya Cloth Sales brings you the finest collection of traditional and designer sarees. Experience quality, tradition, and style in every weave."
      kpis={[
        {
          value: "1000+",
          label: "Happy Clients",
        },
        {
          value: "20+",
          label: "Years Legacy",
        },
        {
          value: "500+",
          label: "Premium Designs",
        },
      ]}
      enableKpiAnimation={true}
      buttons={[
        {
          text: "View Collection",
          href: "#products",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/beautiful-young-woman-wearing-sari_23-2149502967.jpg"
      imageAlt="Traditional Saree Showcase"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/side-view-women-with-sari-shopping_23-2149461694.jpg",
          alt: "Side view women with sari shopping",
        },
        {
          src: "http://img.b2bpic.net/free-photo/young-indian-woman-wearing-sari_23-2149400918.jpg",
          alt: "Young indian woman wearing sari",
        },
        {
          src: "http://img.b2bpic.net/free-photo/young-indian-woman-wearing-sari_23-2149400917.jpg",
          alt: "Young indian woman wearing sari",
        },
        {
          src: "http://img.b2bpic.net/free-photo/front-view-smiley-women-walking-together_23-2149461702.jpg",
          alt: "Front view smiley women walking together",
        },
        {
          src: "http://img.b2bpic.net/free-photo/medium-shot-beautiful-woman-with-braids_23-2151429463.jpg",
          alt: "Medium shot beautiful woman with braids",
        },
      ]}
      marqueeItems={[
        {
          type: "text",
          text: "Silk",
        },
        {
          type: "text",
          text: "Kanjivaram",
        },
        {
          type: "text",
          text: "Cotton",
        },
        {
          type: "text",
          text: "Designer",
        },
        {
          type: "text",
          text: "Handloom",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <SplitAbout
      textboxLayout="split"
      useInvertedBackground={false}
      title="Your Trusted Destination for Quality Textiles"
      description="Located in the heart of Gudivada, we provide curated collections that celebrate the richness of Indian traditions. Our commitment is to deliver quality fabrics that define elegance."
      bulletPoints={[
        {
          title: "Authentic Quality",
          description: "Handpicked sarees known for durability and grace.",
        },
        {
          title: "Tradition Meets Trends",
          description: "Classic silks blended with contemporary fashion.",
        },
        {
          title: "Personalized Service",
          description: "Dedicated staff helping you find the perfect drape.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/bearded-young-man-choosing-shirt-hanging-rail-shop_23-2148175705.jpg"
      imageAlt="Inside Our Showroom"
      mediaAnimation="blur-reveal"
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={true}
      products={[
        {
          id: "p1",
          name: "Banarasi Silk",
          price: "₹4,500",
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-young-woman-wearing-sari_23-2149502992.jpg",
        },
        {
          id: "p2",
          name: "Kanchipuram Classic",
          price: "₹6,200",
          imageSrc: "http://img.b2bpic.net/free-photo/tender-indian-girl-saree-with-violet-lips-make-up-posed-field-sunset-fashionable-india-model_627829-6070.jpg",
        },
        {
          id: "p3",
          name: "Floral Chiffon",
          price: "₹2,100",
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-young-woman-wearing-sari_23-2149503024.jpg",
        },
        {
          id: "p4",
          name: "Embroidered Organza",
          price: "₹3,800",
          imageSrc: "http://img.b2bpic.net/free-photo/young-indian-woman-wearing-sari_23-2149400883.jpg",
        },
        {
          id: "p5",
          name: "Designer Wedding",
          price: "₹8,900",
          imageSrc: "http://img.b2bpic.net/free-photo/young-indian-woman-wearing-sari_23-2149400866.jpg",
        },
        {
          id: "p6",
          name: "Cotton Festive",
          price: "₹1,500",
          imageSrc: "http://img.b2bpic.net/free-photo/young-indian-woman-wearing-sari_23-2149400880.jpg",
        },
      ]}
      title="Our Exclusive Collection"
      description="Discover a stunning range of sarees tailored for every occasion."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "100%",
          title: "Pure Quality",
          description: "Authentic fabrics guaranteed.",
          icon: CheckCircle,
        },
        {
          id: "m2",
          value: "5000+",
          title: "Happy Families",
          description: "Trusted by our Gudivada community.",
          icon: Heart,
        },
        {
          id: "m3",
          value: "50+",
          title: "Collections",
          description: "Diverse designs for every taste.",
          icon: Sparkles,
        },
      ]}
      title="Our Impact in Numbers"
      description="Serving the community for decades with integrity."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwo
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "t1",
          name: "Ganesh T",
          role: "Customer",
          testimonial: "Very good clothing collection. Authentic and reliable.",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-young-woman-wearing-traditional-sari-garment_23-2149565142.jpg",
        },
        {
          id: "t2",
          name: "Deepak S",
          role: "Customer",
          testimonial: "A better place to shop for traditional sarees.",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-beautiful-young-woman-standing-looking-down_114579-81529.jpg",
        },
        {
          id: "t3",
          name: "Praveen W",
          role: "Customer",
          testimonial: "Superb collection and very helpful staff.",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-young-woman-wearing-tradition-sari-garment_52683-90221.jpg",
        },
        {
          id: "t4",
          name: "Ananya R",
          role: "Customer",
          testimonial: "Love the variety and the quality of silk available here.",
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-young-beautiful-girl-wearing-purple-dress-wreath-with-garland-neck-holding-christmas-balls-ears-crossing-hands-isolated-olive-green-background_141793-104881.jpg",
        },
        {
          id: "t5",
          name: "Sita M",
          role: "Customer",
          testimonial: "My go-to place for all festive shopping.",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-woman-working-dried-flowers-shop_23-2151362123.jpg",
        },
      ]}
      title="What Our Customers Say"
      description="Heartfelt feedback from our valued community members."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "f1",
          title: "What are your store timings?",
          content: "We are open Monday to Saturday, 9:30 AM onwards.",
        },
        {
          id: "f2",
          title: "Do you provide delivery?",
          content: "Yes, we offer local delivery services.",
        },
        {
          id: "f3",
          title: "Where is the store located?",
          content: "We are located at #9/36-4, Market Center, Srirampuram, Near Vinayaka Temple, Gudivada.",
        },
      ]}
      title="Frequently Asked Questions"
      description="Have questions? We've got answers."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={true}
      title="Visit Our Store"
      description="We are located at Market Center, Srirampuram, near Vinayaka Temple, Gudivada. Come explore our latest collections."
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Your Name",
          required: true,
        },
        {
          name: "phone",
          type: "tel",
          placeholder: "Your Phone Number",
          required: true,
        },
      ]}
      textarea={{
        name: "message",
        placeholder: "How can we help you?",
        required: true,
      }}
      imageSrc="http://img.b2bpic.net/free-photo/city-background-panoramic-view_23-2148892904.jpg"
      imageAlt="Store Exterior"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoEmphasis
      columns={[
        {
          items: [
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Collection",
              href: "#products",
            },
            {
              label: "Contact Us",
              href: "#contact",
            },
          ],
        },
        {
          items: [
            {
              label: "Phone: 093476 75933",
              href: "tel:09347675933",
            },
            {
              label: "Gudivada, Andhra Pradesh",
              href: "#",
            },
          ],
        },
      ]}
      logoText="SRI JANAPRIYA"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
