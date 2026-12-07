import BackBtn from "../components/BackBtn";
import { motion } from "framer-motion";
import Footer from "../components/Footer";
import AppStoreButtons from "../components/AppStoreButtons";

const PumpnowDriver = () => {
  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  const contributions = [
    "Built driver registration and onboarding flows, including profile completion and identity or vehicle document submission.",
    "Created driver availability controls that let drivers go online or offline and share availability for dispatch.",
    "Implemented incoming delivery offers with order details and accept or decline actions, plus active and completed order views.",
    "Added delivery workflow tools for viewing customer delivery information, updating order progress, and contacting customers.",
    "Integrated live location updates for dispatch and customer tracking, including background tracking while a delivery is active.",
    "Added clear location permission disclosures and controls so background tracking starts with driver consent and stops when appropriate.",
    "Built driver earnings and delivery history views, with wallet and payout information connected to the driver account.",
    "Implemented account authentication, push notifications, and reliability improvements for driver sessions and Android releases.",
  ];

  const features = [
    "Driver registration and verification",
    "Online and offline availability",
    "Incoming delivery offers",
    "Accept, decline, and manage orders",
    "Active delivery status updates",
    "Background location tracking with consent",
    "Customer contact and delivery details",
    "Earnings, delivery history, and notifications",
  ];

  return (
    <div className="bg-gradient-to-br from-black via-[#000] to-black text-[#ECE7E1] font-poppins">
      <div className="lg:px-0 max-w-7xl mx-auto pt-32">
        <BackBtn />
        <motion.header
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="mt-10 flex flex-col gap-5 ml-6 lg:ml-0"
        >
          <h1 className="text-4xl lg:text-8xl font-bold text-white">Pumpnow Driver</h1>
          <p className="text-neutral-500 text-lg max-w-6xl">
            A driver-focused mobile app for getting verified, receiving fuel
            delivery jobs, managing active deliveries, and keeping customers
            updated with location-aware tracking.
          </p>
          <span className="border-l-2 border-red-500 pl-4 text-md lg:text-xl text-neutral-500">
            Stack: React Native, Expo, TypeScript, Expo Router, Google Maps,
            Firebase, push notifications, and background location services.
          </span>
          <AppStoreButtons app="driver" />
        </motion.header>

        <section>
          <h2 className="border-l-2 border-red-500 pl-4 mt-10 text-2xl lg:text-4xl ml-6 lg:ml-0">
            My Role & Contributions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:mt-10 bg-gradient-to-b from-[#111]/10 via-[#000]/50 to-[#111]/10 p-6 rounded-lg">
            {contributions.map((description, index) => (
              <motion.div
                key={description}
                variants={fadeInUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="border border-white/15 p-4 rounded-lg"
              >
                <p className="text-neutral-500 text-md">{description}</p>
              </motion.div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="border-l-2 border-red-500 pl-4 mt-10 text-2xl lg:text-4xl ml-6 lg:ml-0">
            Core Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 bg-gradient-to-b from-[#111]/10 via-[#000]/50 to-[#111]/10 p-6 rounded-lg">
            {features.map((title, index) => (
              <motion.div
                key={title}
                variants={fadeInUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="border border-white/15 p-4 rounded-lg flex items-center justify-center"
              >
                <p className="text-neutral-500 text-center text-md">{title}</p>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
      <Footer />
    </div>
  );
};

export default PumpnowDriver;
