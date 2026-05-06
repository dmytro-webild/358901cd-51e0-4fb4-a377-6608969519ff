"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FeatureCardTwentyFive from '@/components/sections/feature/FeatureCardTwentyFive';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import HeroBillboardScroll from '@/components/sections/hero/HeroBillboardScroll';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import TeamCardTen from '@/components/sections/team/TeamCardTen';
import { Award, Shield, Zap, UserCheck, Users, Camera, Clock, Star, BadgeCheck } from "lucide-react";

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
              { name: "Elite Membership", id: "membership" },
              { name: "Grill Status", id: "status" },
              { name: "Virtual Tour", id: "tour" },
              { name: "Legends", id: "team" },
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
              { id: "p1", name: "Interactive Meat Selection", price: "Choose Cut", imageSrc: "http://img.b2bpic.net/free-photo/side-view-traditional-azerbaijani-buglama-white-plate-with-onions_140725-10305.jpg" },
              { id: "p2", name: "Grilled Lamb Ribs", price: "Premium", imageSrc: "http://img.b2bpic.net/free-photo/top-view-lamb-ribs-kebab-served-with-fresh-vegetables-wooden-cutting-board_140725-12397.jpg" },
              { id: "p3", name: "Mixed Grills", price: "Best-Seller", imageSrc: "http://img.b2bpic.net/free-photo/seafood-rice-vegetables-dish_23-2148249218.jpg" },
            ]}
            title="Signature Masterpieces"
            description="Our legendary offerings crafted with generations of expertise. Experience our interactive selection today."
          />
        </div>

        <div id="status" data-section="status">
            <FeatureCardTwentyFive 
                animationType="slide-up"
                textboxLayout="split"
                useInvertedBackground={true}
                title="Live Grill Status"
                description="Track our real-time grill output to ensure you get your order at the peak of freshness."
                features={[{ 
                    title: "Real-time Availability", 
                    description: "See which items are fresh off the fire right now.", 
                    icon: Clock, 
                    mediaItems: [{ imageSrc: "http://img.b2bpic.net/free-photo/purple-rice-berries-cooked-with-grilled-chicken-breast-pumpkin-carrot-leaves-mint-leaves-dish-spoon-fork-clean-food_1150-19859.jpg" }, { imageSrc: "http://img.b2bpic.net/free-photo/beef-bone-barbeque-with-onion-green-salad-spices_114579-2938.jpg" }]
                }]}
            />
        </div>

        <div id="tour" data-section="tour">
            <FeatureCardTwentyFive 
                animationType="slide-up"
                textboxLayout="split"
                useInvertedBackground={false}
                title="360 Virtual Tour"
                description="Explore our legendary dining halls from anywhere in the world."
                features={[{ 
                    title: "Explore the Halls", 
                    description: "Walk through our spacious locations in Hadayek El Kobba.", 
                    icon: Camera, 
                    mediaItems: [{ imageSrc: "http://img.b2bpic.net/free-photo/royal-dining-room-with-wooden-furniture-chandeliers_114579-2222.jpg" }, { imageSrc: "http://img.b2bpic.net/free-photo/3d-view-chinese-new-year-reunion-dinner-table-arrangement_23-2151072495.jpg" }]
                }]}
            />
        </div>

        <div id="membership" data-section="membership">
          <FeatureCardTwentyFive
            animationType="slide-up"
            textboxLayout="split"
            useInvertedBackground={true}
            features={[
              {
                title: "Elite Rewards Portal",                description: "Exclusive access for members to track points, redeem rewards, and book tables first.",                icon: Star,
                mediaItems: [
                  { imageSrc: "http://img.b2bpic.net/free-photo/gold-credit-card-with-key-hand_23-2149176318.jpg" },
                  { imageSrc: "http://img.b2bpic.net/free-photo/digital-marketing-concept-with-smartphone_23-2149156461.jpg" },
                ],
              },
            ]}
            title="El Haty Elite"
            description="Join our exclusive membership portal for loyal food lovers."
            buttons={[{ text: "Login to Portal", href: "#" }]}
          />
        </div>

        <div id="team" data-section="team">
            <TeamCardTen 
                title="Meet the Legends"
                tag="Our Staff"
                memberVariant="card"
                useInvertedBackground={false}
                members={[
                    { id: "t1", name: "Chef Mahmoud", imageSrc: "http://img.b2bpic.net/free-photo/front-view-smiley-woman-kitchen_23-2149631732.jpg" },
                    { id: "t2", name: "Master Grill Ali", imageSrc: "http://img.b2bpic.net/free-photo/side-view-grilled-fish-fillet-with-lemon-cucumber-tray_141793-3635.jpg" },
                ]}
            />
        </div>

        <div id="footer" data-section="footer">
          <FooterBaseCard
            logoText="El Haty"
            columns={[
              { title: "Locations", items: [{ label: "Hadayek El Kobba", href: "#" }, { label: "Dokki", href: "#" }] },
              { title: "Services", items: [{ label: "Elite Portal", href: "#membership" }, { label: "Virtual Tour", href: "#tour" }] },
            ]}
          />
          <div className="flex justify-center p-8 bg-card">
             <div className="flex items-center gap-2 px-4 py-2 bg-background rounded-full border border-primary-cta">
                 <BadgeCheck className="w-5 h-5 text-primary-cta" />
                 <span className="text-sm font-semibold">Certified Authentic Egyptian Grill</span>
             </div>
          </div>
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}