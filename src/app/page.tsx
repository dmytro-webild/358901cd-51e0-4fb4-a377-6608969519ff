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
import { Award, Shield, Zap, UserCheck } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="elastic-effect"
      defaultTextAnimation="background-highlight"
      borderRadius="pill"
      contentWidth="medium"
      sizing="medium"
      background="circleGradient"
      cardStyle="glass-elevated"
      primaryButtonStyle="gradient"
      secondaryButtonStyle="glass"
      headingFontWeight="normal"
    >
      <ReactLenis root>
        <div id="nav" data-section="nav">
          <NavbarStyleFullscreen
            navItems={[
              { name: "Home", id: "hero" },
              { name: "Signature", id: "gallery" },
              { name: "Membership", id: "membership" },
              { name: "Reservations", id: "contact" },
            ]}
            brandName="El Haty"
          />
        </div>

        <div id="hero" data-section="hero">
          <HeroBillboardScroll
            background={{ variant: "gradient-bars" }}
            title="الحاتي الأصلي.. طعم يجمع العائلة منذ سنوات"
            description="Experience the finest Egyptian grills and authentic oriental flavors in the heart of Cairo."
            imageSrc="http://img.b2bpic.net/free-photo/closeup-turk-with-coffee-blurred-background_169016-15144.jpg"
          />
        </div>

        <div id="gallery" data-section="gallery">
          <ProductCardThree
            animationType="slide-up"
            textboxLayout="split-description"
            gridVariant="three-columns-all-equal-width"
            useInvertedBackground={false}
            products={[
              { id: "p1", name: "Grilled Lamb Ribs", price: "Premium", imageSrc: "http://img.b2bpic.net/free-photo/side-view-traditional-azerbaijani-buglama-white-plate-with-onions_140725-10305.jpg" },
              { id: "p2", name: "Rice Me'amar", price: "Special", imageSrc: "http://img.b2bpic.net/free-photo/seafood-rice-vegetables-dish_23-2148249218.jpg" },
              { id: "p3", name: "Authentic Molokhia", price: "Traditional", imageSrc: "http://img.b2bpic.net/free-photo/baked-pumpkin-caramel-cream-walnuts-mint-tea-armudy-side-view_141793-3214.jpg" },
              { id: "p4", name: "Mixed Grills", price: "Best-Seller", imageSrc: "http://img.b2bpic.net/free-photo/top-view-lamb-ribs-kebab-served-with-fresh-vegetables-wooden-cutting-board_140725-12397.jpg" },
              { id: "p5", name: "Stuffed Pigeon", price: "Delicacy", imageSrc: "http://img.b2bpic.net/free-photo/rice-pilaf-with-sincan-glass-red-wine_140725-8784.jpg" },
              { id: "p6", name: "Oriental Tagine", price: "Savory", imageSrc: "http://img.b2bpic.net/free-photo/cheese-vegetables-plate-top-view_140725-9446.jpg" },
            ]}
            title="Signature Masterpieces"
            description="Our legendary offerings crafted with generations of expertise."
          />
        </div>

        <div id="membership" data-section="membership">
          <FeatureCardTwentyFive
            animationType="slide-up"
            textboxLayout="split"
            useInvertedBackground={true}
            features={[
              {
                title: "Elite Rewards",                description: "Earn points on every meal at El Haty and unlock exclusive perks.",                icon: UserCheck,
                mediaItems: [
                  { imageSrc: "http://img.b2bpic.net/free-photo/gold-credit-card-with-key-hand_23-2149176318.jpg" },
                  { imageSrc: "http://img.b2bpic.net/free-photo/digital-marketing-concept-with-smartphone_23-2149156461.jpg" },
                ],
              },
            ]}
            title="El Haty Elite"
            description="Join our exclusive membership portal for loyal food lovers."
            buttons={[{ text: "Join Now", href: "#" }]}
          />
        </div>

        <div id="features" data-section="features">
          <FeatureCardTwentyFive
            animationType="slide-up"
            textboxLayout="split"
            useInvertedBackground={false}
            features={[
              {
                title: "Finest Baladi Meat",                description: "Hand-selected cuts for superior taste.",                icon: Shield,
                mediaItems: [
                  { imageSrc: "http://img.b2bpic.net/free-photo/beef-bone-barbeque-with-onion-green-salad-spices_114579-2938.jpg" },
                  { imageSrc: "http://img.b2bpic.net/free-photo/purple-rice-berries-cooked-with-grilled-chicken-breast-pumpkin-carrot-leaves-mint-leaves-dish-spoon-fork-clean-food_1150-19859.jpg" },
                ],
              },
              {
                title: "Spacious Dining Halls",                description: "Home to the largest dining hall in Hadayek El Kobba.",                icon: Award,
                mediaItems: [
                  { imageSrc: "http://img.b2bpic.net/free-photo/royal-dining-room-with-wooden-furniture-chandeliers_114579-2222.jpg" },
                  { imageSrc: "http://img.b2bpic.net/free-photo/3d-view-chinese-new-year-reunion-dinner-table-arrangement_23-2151072495.jpg" },
                ],
              },
              {
                title: "Expert Grill Masters",                description: "Tradition perfected over an open flame.",                icon: Zap,
                mediaItems: [
                  { imageSrc: "http://img.b2bpic.net/free-photo/side-view-grilled-fish-fillet-with-lemon-cucumber-tray_141793-3635.jpg" },
                  { imageSrc: "http://img.b2bpic.net/free-photo/front-view-smiley-woman-kitchen_23-2149631732.jpg" },
                ],
              },
            ]}
            title="The El Haty Tradition"
            description="Where luxury meets authentic Egyptian hospitality."
          />
        </div>

        <div id="footer" data-section="footer">
          <FooterBaseCard
            logoText="El Haty"
            columns={[
              { title: "Locations", items: [{ label: "Hadayek El Kobba", href: "#" }, { label: "Dokki", href: "#" }] },
              { title: "Quick Links", items: [{ label: "Membership", href: "#membership" }, { label: "Reservations", href: "#contact" }] },
            ]}
          />
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}