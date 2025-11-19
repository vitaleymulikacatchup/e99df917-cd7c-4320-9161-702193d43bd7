"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleMinimal from "@/components/navbar/NavbarStyleMinimal";
import HeroBillboardCarousel from "@/components/sections/hero/HeroBillboardCarousel";
import AboutPhoneTimeline from "@/components/sections/about/AboutPhoneTimeline";
import ProductCardThree from "@/components/sections/product/ProductCardThree";
import TestimonialCardThree from "@/components/sections/testimonial/TestimonialCardThree";
import ContactSplit from "@/components/sections/contact/ContactSplit";
import FooterLogoEmphasis from "@/components/sections/footer/FooterLogoEmphasis";
import { Coffee, Leaf, Sparkles, Star, Mail } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="text-stagger"
      defaultTextAnimation="entrance-slide"
      borderRadius="soft"
      contentWidth="small"
      sizing="small"
      background="aurora"
      cardStyle="gradient-bordered"
      primaryButtonStyle="flat"
      secondaryButtonStyle="glass"
      showBlurBottom={true}
    >
      <div id="nav" data-section="nav">
        <NavbarStyleMinimal
          brandName="CoffeeLux"
          button={{
            text: "Reserve Table",
            href: "contact"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboardCarousel
          title="Exceptional Coffee Experiences"
          description="Discover the art of specialty coffee crafted by our expert baristas"
          tag="Premium Coffee"
          tagIcon={Coffee}
          mediaItems={[
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1763566019695-v1vfgrid.jpg",
              imageAlt: "Espresso shot"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1763566021238-o643e6mt.jpg",
              imageAlt: "Latte with art"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1763566022616-u6wc2qxc.jpg",
              imageAlt: "Coffee beans"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1763566023755-vxlrbzvf.jpg",
              imageAlt: "Cappuccino foam"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1763566024999-k4e60g4d.jpg",
              imageAlt: "Pour over brewing"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1763566026389-u79vn8yw.jpg",
              imageAlt: "Coffee shop interior"
            }
          ]}
          buttons={[
            {
              text: "Visit Us",
              href: "contact"
            },
            {
              text: "View Menu",
              href: "about"
            }
          ]}
        />
      </div>

      <div id="about" data-section="about">
        <AboutPhoneTimeline
          tag="Our Story"
          tagIcon={Leaf}
          title="Passion for Perfect Coffee"
          description="Since 2015, we have been sourcing the finest beans from around the world. Our commitment to quality, sustainability, and craftsmanship has made us the go-to destination for coffee lovers."
          phoneOne={{
            imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1763566027860-7c7bh96x.jpg",
            imageAlt: "Coffee shop preparation"
          }}
          phoneTwo={{
            imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1763566029054-fyhq9mdm.jpg",
            imageAlt: "Barista crafting coffee"
          }}
          buttons={[
            {
              text: "Learn More",
              href: "#"
            }
          ]}
        />
      </div>

      <div id="products" data-section="products">
        <ProductCardThree
          title="Signature Brews"
          description="Our expertly crafted coffee selections"
          tag="Menu"
          tagIcon={Sparkles}
          products={[
            {
              id: "1",
              name: "Single Origin Espresso",
              price: "$5.50",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1763566030329-powykdgo.jpg",
              imageAlt: "Espresso shot"
            },
            {
              id: "2",
              name: "Classic Cappuccino",
              price: "$6.25",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1763566031920-9iou818k.jpg",
              imageAlt: "Cappuccino"
            },
            {
              id: "3",
              name: "Smooth Americano",
              price: "$4.75",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1763566033335-kb27ail4.jpg",
              imageAlt: "Americano"
            }
          ]}
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          textboxLayout="default"
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardThree
          title="What Our Customers Say"
          description="Real feedback from coffee enthusiasts who visit us daily"
          tag="Reviews"
          tagIcon={Star}
          testimonials={[
            {
              id: "1",
              name: "Emma Johnson",
              handle: "@emmajoffee",
              testimonial: "The best espresso I have ever tasted. The baristas are incredibly knowledgeable and make every visit special.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1763566034483-g9511gj6.jpg",
              imageAlt: "Emma Johnson"
            },
            {
              id: "2",
              name: "Michael Chen",
              handle: "@coffeelover_mc",
              testimonial: "This coffee shop has become my second home. The atmosphere is perfect and the quality is unmatched.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1763566035644-q5l67sho.jpg",
              imageAlt: "Michael Chen"
            },
            {
              id: "3",
              name: "Sarah Williams",
              handle: "@sarah_mornings",
              testimonial: "Every cup is a work of art. I appreciate their commitment to sourcing ethical and sustainable beans.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1763566036787-oxto9ruw.jpg",
              imageAlt: "Sarah Williams"
            },
            {
              id: "4",
              name: "James Rodriguez",
              handle: "@caffeine_addict",
              testimonial: "From the first sip, you can taste the difference. This is premium coffee done right.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1763566037895-ogyg9011.jpg",
              imageAlt: "James Rodriguez"
            }
          ]}
          animationType="slide-up"
          textboxLayout="default"
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplit
          tag="Get In Touch"
          tagIcon={Mail}
          title="Stay Updated"
          description="Subscribe to our newsletter for exclusive offers, new menu items, and brewing tips."
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1763566019695-v1vfgrid.jpg"
          imageAlt="Coffee shop"
          mediaPosition="right"
          inputPlaceholder="Enter your email"
          buttonText="Subscribe"
          termsText="We respect your privacy. Unsubscribe at any time."
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterLogoEmphasis
          logoText="CoffeeLux"
          columns={[
            {
              items: [
                {
                  label: "Home",
                  href: "#"
                },
                {
                  label: "Menu",
                  href: "#"
                },
                {
                  label: "About",
                  href: "#"
                }
              ]
            },
            {
              items: [
                {
                  label: "Contact",
                  href: "contact"
                },
                {
                  label: "Reservations",
                  href: "#"
                },
                {
                  label: "Hours",
                  href: "#"
                }
              ]
            },
            {
              items: [
                {
                  label: "Privacy Policy",
                  href: "#"
                },
                {
                  label: "Terms",
                  href: "#"
                },
                {
                  label: "Careers",
                  href: "#"
                }
              ]
            }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}
