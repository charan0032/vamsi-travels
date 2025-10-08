import React, { useEffect, useRef } from 'react';
import { Helmet } from 'react-helmet-async';
import Navigation from './components/Navigation';
import Slider from './components/Slider';
import WhyToChooseUS from './components/WhyToChooseUS';
import CarScroll from './components/CarScroller';
import PopularJourney from './components/PopularJourney';
import Footer from './components/Footer';
import ContactUs from './components/ContactUs';
import MobileNavBar from './components/MobileNavBar';
import Hero from './components/Hero';

const App = () => {
  useEffect(() => {
    document.documentElement.classList.remove('dark');
    document.documentElement.style.colorScheme = 'light';
  }, []);

  const homePage = useRef(null);
  const servicePage = useRef(null);
  const contactPage = useRef(null);
  const RentPage = useRef(null);

  return (
    <div>
      {/* ✅ SEO META TAGS */}
      <Helmet>
        {/* ---------- Primary Meta ---------- */}
        <title>
          Kakinada Travels (Vamsi Travels) | Car Rentals, Cabs, Taxi & Tour Packages
        </title>
        <meta
          name="description"
          content="Kakinada Travels (Vamsi Travels) — trusted travel agency in Kakinada offering car rentals, cab services, taxi booking, and tour packages across Andhra Pradesh."
        />
        <meta
          name="keywords"
          content="Kakinada Travels, Vamsi Travels, Kakinada car rentals, cab booking Kakinada, taxi service Kakinada, travels in Kakinada, Kakinada tour packages, car hire Kakinada, bus rentals Kakinada"
        />
        <meta name="author" content="Vamsi Travels - Kakinada Travels" />
        <meta name="robots" content="index, follow" />
        <meta name="language" content="English" />
        <link rel="canonical" href="https://www.kakinadatravels.in" />

        {/* ---------- Open Graph / Facebook ---------- */}
        <meta property="og:type" content="website" />
        <meta
          property="og:title"
          content="Kakinada Travels (Vamsi Travels) | Car Rentals, Cabs & Tour Packages"
        />
        <meta
          property="og:description"
          content="Explore Andhra Pradesh with Kakinada Travels — reliable car rentals, cabs, and tour packages from Vamsi Travels."
        />
        <meta property="og:url" content="https://www.kakinadatravels.in" />
        <meta property="og:site_name" content="Kakinada Travels" />
        <meta
          property="og:image"
          content="https://firebasestorage.googleapis.com/v0/b/mychoice-5eae5.appspot.com/o/images%2FVamsi%20Travels%20(2).jpg?alt=media&token=dce15d46-5c48-45a0-8bb2-2f092a9eff3d"
        />

        {/* ---------- Twitter Card ---------- */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Kakinada Travels (Vamsi Travels) | Best Cab & Car Rental in Kakinada"
        />
        <meta
          name="twitter:description"
          content="Affordable and safe car rentals, cabs, and tour packages in Kakinada — powered by Vamsi Travels."
        />
        <meta
          name="twitter:image"
          content="https://firebasestorage.googleapis.com/v0/b/mychoice-5eae5.appspot.com/o/images%2FVamsi%20Travels%20(2).jpg?alt=media&token=dce15d46-5c48-45a0-8bb2-2f092a9eff3d"
        />
        <meta name="twitter:site" content="@kakinadatravels" />

        {/* ---------- Business Structured Data ---------- */}
        <script type="application/ld+json">{`
        {
          "@context": "https://schema.org",
          "@type": "TravelAgency",
          "name": "Kakinada Travels (Vamsi Travels)",
          "image": "https://firebasestorage.googleapis.com/v0/b/mychoice-5eae5.appspot.com/o/images%2FVamsi%20Travels%20(2).jpg?alt=media&token=dce15d46-5c48-45a0-8bb2-2f092a9eff3d",
          "url": "https://www.kakinadatravels.in",
          "telephone": "+91-8143413999",
          "email": "info@kakinadatravels.in",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "Main Road, Kakinada",
            "addressLocality": "Kakinada",
            "addressRegion": "Andhra Pradesh",
            "postalCode": "533001",
            "addressCountry": "IN"
          },
          "priceRange": "₹500 - ₹5000",
          "description": "Kakinada Travels (Vamsi Travels) provides reliable car rentals, cab booking, and tour packages in and around Kakinada, Andhra Pradesh.",
          "openingHours": "Mo-Su 08:00-20:00",
          "sameAs": [
            "https://www.facebook.com/kakinadatravels",
            "https://www.instagram.com/kakinadatravels",
            "https://twitter.com/kakinadatravels"
          ]
        }
        `}</script>
      </Helmet>

      {/* ✅ UI Components */}
      <Navigation
        homePage={homePage}
        servicePage={servicePage}
        contactPage={contactPage}
        RentPage={RentPage}
      />
      <MobileNavBar
        homePage={homePage}
        servicePage={servicePage}
        contactPage={contactPage}
        RentPage={RentPage}
      />
      <div className='line-height'></div>
      <Hero />
      <WhyToChooseUS homePage={homePage} />
      <CarScroll RentPage={RentPage} />
      <PopularJourney servicePage={servicePage} contactPage={contactPage} />
      <ContactUs contactPage={contactPage} />
      <Footer />
    </div>
  );
};

export default App;
