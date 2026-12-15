import { MotionConfig } from "motion/react";
import Nav from "./components/Nav";
import Marquee from "./components/Marquee";
import Hero from "./sections/Hero";
import Work from "./sections/Work";
import Metrics from "./sections/Metrics";
import Experience from "./sections/Experience";
import Stack from "./sections/Stack";
import Credentials from "./sections/Credentials";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";
import { ProfileCardProvider } from "./components/profile/ProfileCard";

// The RAG chatbot (src/components/Chatbot) is off for now; it will be rebuilt on Supabase.

const App = () => (
  <MotionConfig reducedMotion="user">
    <ProfileCardProvider>
    <Nav />
    <main id="main">
      <Hero />
      <Marquee />
      <Work />
      <Metrics />
      <Experience />
      <Stack />
      <Credentials />
      <Contact />
    </main>
    <Footer />
    </ProfileCardProvider>
  </MotionConfig>
);

export default App;
