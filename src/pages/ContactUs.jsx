import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";
import ContactHero from "../components/ContactHero.jsx";
import ContactForm from "../components/ContactForm.jsx";
import EmergencyCard from "../components/EmergencyCard.jsx";
import ContactInfo from "../components/ContactInfo.jsx";
import OfficeMap from "../components/OfficeMap.jsx";
import SocialChannels from "../components/SocialChannels.jsx";
import Faq from "../components/Faq.jsx";

function ContactUs() {
  return (
    <>
      <Header />
      <main className="bg-surface text-body-md text-secondary">
        <ContactHero />

        <div className="mx-auto -mt-6 grid max-w-7xl grid-cols-1 gap-6 px-5 lg:grid-cols-12 lg:px-12">
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

          <div className="lg:col-span-5">
            <EmergencyCard />
            <ContactInfo />
            <OfficeMap />
          </div>
        </div>

        <SocialChannels />
        <Faq />
      </main>
      <Footer />
    </>
  );
}

export default ContactUs;
