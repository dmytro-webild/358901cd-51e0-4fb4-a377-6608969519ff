"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FeatureCardTwentyFive from '@/components/sections/feature/FeatureCardTwentyFive';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import HeroBillboardScroll from '@/components/sections/hero/HeroBillboardScroll';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import PricingCardEight from '@/components/sections/pricing/PricingCardEight';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import TeamCardTwo from '@/components/sections/team/TeamCardTwo';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';
import { Award, Shield, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="elastic-effect"
        defaultTextAnimation="background-highlight"
        borderRadius="pill"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "Signature",
          id: "gallery",
        },
        {
          name: "Menu",
          id: "menu",
        },
        {
          name: "Reservations",
          id: "contact",
        },
      ]}
      brandName="El Haty"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardScroll
      background={{
        variant: "gradient-bars",
      }}
      title="الحاتي الأصلي.. طعم يجمع العائلة منذ سنوات"
      description="Experience the finest Egyptian grills and authentic oriental flavors in the heart of Cairo."
      imageSrc="http://img.b2bpic.net/free-photo/closeup-turk-with-coffee-blurred-background_169016-15144.jpg?_wi=1"
    />
  </div>

  <div id="gallery" data-section="gallery">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="split-description"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          name: "Grilled Lamb Ribs",
          price: "Premium",
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-traditional-azerbaijani-buglama-white-plate-with-onions_140725-10305.jpg?_wi=1",
        },
        {
          id: "p2",
          name: "Rice Me'amar",
          price: "Special",
          imageSrc: "http://img.b2bpic.net/free-photo/seafood-rice-vegetables-dish_23-2148249218.jpg?_wi=1",
        },
        {
          id: "p3",
          name: "Authentic Molokhia",
          price: "Traditional",
          imageSrc: "http://img.b2bpic.net/free-photo/baked-pumpkin-caramel-cream-walnuts-mint-tea-armudy-side-view_141793-3214.jpg",
        },
        {
          id: "p4",
          name: "Mixed Grills",
          price: "Best-Seller",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-lamb-ribs-kebab-served-with-fresh-vegetables-wooden-cutting-board_140725-12397.jpg",
        },
        {
          id: "p5",
          name: "Stuffed Pigeon",
          price: "Delicacy",
          imageSrc: "http://img.b2bpic.net/free-photo/rice-pilaf-with-sincan-glass-red-wine_140725-8784.jpg",
        },
        {
          id: "p6",
          name: "Oriental Tagine",
          price: "Savory",
          imageSrc: "http://img.b2bpic.net/free-photo/cheese-vegetables-plate-top-view_140725-9446.jpg",
        },
      ]}
      title="Signature Masterpieces"
      description="Our legendary offerings crafted with generations of expertise."
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentyFive
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          title: "Finest Baladi Meat",
          description: "Hand-selected cuts for superior taste.",
          icon: Shield,
          mediaItems: [
            {
              imageSrc: "http://img.b2bpic.net/free-photo/beef-bone-barbeque-with-onion-green-salad-spices_114579-2938.jpg",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/purple-rice-berries-cooked-with-grilled-chicken-breast-pumpkin-carrot-leaves-mint-leaves-dish-spoon-fork-clean-food_1150-19859.jpg",
            },
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/closeup-turk-with-coffee-blurred-background_169016-15144.jpg?_wi=2",
          imageAlt: "grilled lamb ribs gourmet plate",
        },
        {
          title: "Spacious Dining Halls",
          description: "Home to the largest dining hall in Hadayek El Kobba.",
          icon: Award,
          mediaItems: [
            {
              imageSrc: "http://img.b2bpic.net/free-photo/royal-dining-room-with-wooden-furniture-chandeliers_114579-2222.jpg",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/3d-view-chinese-new-year-reunion-dinner-table-arrangement_23-2151072495.jpg",
            },
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-traditional-azerbaijani-buglama-white-plate-with-onions_140725-10305.jpg?_wi=2",
          imageAlt: "grilled lamb ribs gourmet plate",
        },
        {
          title: "Expert Grill Masters",
          description: "Tradition perfected over an open flame.",
          icon: Zap,
          mediaItems: [
            {
              imageSrc: "http://img.b2bpic.net/free-photo/side-view-grilled-fish-fillet-with-lemon-cucumber-tray_141793-3635.jpg",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/front-view-smiley-woman-kitchen_23-2149631732.jpg",
            },
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/seafood-rice-vegetables-dish_23-2148249218.jpg?_wi=2",
          imageAlt: "grilled lamb ribs gourmet plate",
        },
      ]}
      title="The El Haty Tradition"
      description="Where luxury meets authentic Egyptian hospitality."
    />
  </div>

  <div id="team" data-section="team">
      <TeamCardTwo
      animationType="slide-up"
      textboxLayout="split"
      gridVariant="four-items-2x2-equal-grid"
      useInvertedBackground={false}
      members={[
        {
          id: "m1",
          name: "Captain Ibrahim",
          role: "Senior Host",
          description: "Ensuring your family feast is perfect.",
          imageSrc: "http://img.b2bpic.net/free-photo/female-chef-kitchen-dressed-apron-uniform_23-2149720710.jpg",
        },
        {
          id: "m2",
          name: "Mr. Hassan",
          role: "Head Server",
          description: "Tradition in every gesture.",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-professional-server-posing-with-confidence-with-arms-crossed-studio_482257-100166.jpg",
        },
        {
          id: "m3",
          name: "Chef Ahmed",
          role: "Master Grill",
          description: "The secret behind our signature taste.",
          imageSrc: "http://img.b2bpic.net/free-photo/man-chef-kitchen-with-his-knife_1303-32143.jpg",
        },
        {
          id: "m4",
          name: "Sarah Mansour",
          role: "Floor Manager",
          description: "Managing Cairo's largest dining hall.",
          imageSrc: "http://img.b2bpic.net/free-photo/successful-young-man-stylish-hat-relaxing-alone-cozy-cafeteria-lunch-break-looking-with-happy-expression_273609-1935.jpg",
        },
      ]}
      title="Our Hospitality Team"
      description="Meet the faces behind the legendary service."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwo
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          name: "Sarah Johnson",
          role: "Regular Guest",
          testimonial: "The best Kebab in all of Cairo!",
          imageSrc: "http://img.b2bpic.net/free-photo/small-group-happy-friends-laughing-having-fun-while-eating-dinner-dining-table-home_637285-10338.jpg",
        },
        {
          id: "t2",
          name: "Michael Chen",
          role: "Food Critic",
          testimonial: "A masterpiece of flavor.",
          imageSrc: "http://img.b2bpic.net/free-photo/group-adult-friends-having-dinner-together_23-2148454168.jpg",
        },
        {
          id: "t3",
          name: "Emily Rodriguez",
          role: "Family Guest",
          testimonial: "The Rice Me'amar is legendary.",
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-young-people-having-dinner-together_23-2148454086.jpg",
        },
        {
          id: "t4",
          name: "David Kim",
          role: "Business Lunch",
          testimonial: "Professional and spacious dining.",
          imageSrc: "http://img.b2bpic.net/free-photo/young-happy-woman-her-friends-having-fun-while-drinking-wine-lunch-time-home_637285-3187.jpg",
        },
        {
          id: "t5",
          name: "Omar Fathy",
          role: "Local Resident",
          testimonial: "The Hawaoshi is a hidden favorite.",
          imageSrc: "http://img.b2bpic.net/free-photo/well-done-steak-with-baked-potatoes-vegetables_140725-3571.jpg",
        },
      ]}
      title="Words from Our Guests"
      description="Join thousands of families who call us home."
    />
  </div>

  <div id="menu" data-section="menu">
      <PricingCardEight
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      plans={[
        {
          id: "grill",
          badge: "Crown Jewels",
          price: "Varied",
          subtitle: "Lamb Ribs & Kofta",
          features: [
            "Fresh Baladi Meat",
            "Slow Charcoal Grill",
          ],
          buttons: [
            {
              text: "View Grills",
            },
          ],
        },
        {
          id: "oriental",
          badge: "Kitchen Special",
          price: "Varied",
          subtitle: "Tagines & Pigeon",
          features: [
            "Authentic Recipes",
            "Traditional Preparation",
          ],
          buttons: [
            {
              text: "View Kitchen",
            },
          ],
        },
        {
          id: "family",
          badge: "Value Offers",
          price: "Family Trays",
          subtitle: "For Grand Feasts",
          features: [
            "Generous Portions",
            "Best Value",
          ],
          buttons: [
            {
              text: "View Trays",
            },
          ],
        },
      ]}
      title="Interactive Digital Menu"
      description="Explore our curated grill and oriental sections."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      textboxLayout="split"
      useInvertedBackground={false}
      faqs={[
        {
          id: "f1",
          title: "Where is the largest hall?",
          content: "Our main dining hall is located in the Hadayek El Kobba branch.",
        },
        {
          id: "f2",
          title: "Do you take reservations?",
          content: "Yes, we accept reservations for family gatherings.",
        },
        {
          id: "f3",
          title: "Is the meat fresh?",
          content: "We exclusively use fresh, local Baladi meat.",
        },
      ]}
      title="Common Questions"
      description="Everything you need to know about your dining experience."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={false}
      title="Reserve Your Table"
      description="Book a grand feast or family dinner today."
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Your Name",
        },
        {
          name: "email",
          type: "email",
          placeholder: "Email Address",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/dining-table-with-chairs-tableware_140725-7822.jpg"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseCard
      logoText="El Haty"
      columns={[
        {
          title: "Locations",
          items: [
            {
              label: "Hadayek El Kobba",
              href: "#",
            },
            {
              label: "Dokki",
              href: "#",
            },
          ],
        },
        {
          title: "Quick Links",
          items: [
            {
              label: "Menu",
              href: "#menu",
            },
            {
              label: "Reservations",
              href: "#contact",
            },
          ],
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
