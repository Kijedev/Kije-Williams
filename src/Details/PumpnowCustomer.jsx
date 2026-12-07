import BackBtn from "../components/BackBtn";
import { motion } from "framer-motion";
import Footer from "../components/Footer";
import AppStoreButtons from "../components/AppStoreButtons";

const PumpnowCustomer = () => {
  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  const contributions = [
    "Built customer sign-up, login, account recovery, profile setup, and secure session flows.",
    "Created the fuel ordering journey, including fuel and quantity selection, delivery details, location selection, and instant or scheduled orders.",
    "Integrated map and location services to help customers set a delivery address and follow the delivery.",
    "Connected payment methods and wallet flows to the ordering experience, including payment confirmation and order receipts.",
    "Implemented order history and active order views so customers can review previous purchases and follow current order status.",
    "Added live driver location tracking, order status updates, and in-app notifications throughout delivery.",
    "Built customer profile and support experiences, with responsive states for network conditions and loading or empty content.",
    "Worked on app security and release readiness, including protected authentication data and customer privacy controls.",
  ];

  const features = [
    "Customer registration and secure sign-in",
    "Fuel selection and order placement",
    "Saved and map-selected delivery locations",
    "Instant and scheduled delivery",
    "Payment and wallet options",
    "Live order and driver tracking",
    "Order history and receipts",
    "Notifications and profile management",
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
          <h1 className="text-4xl lg:text-8xl font-bold text-white">Pumpnow Customer</h1>
          <p className="text-neutral-500 text-lg max-w-6xl">
            A mobile app that lets customers order fuel for delivery, manage their
            account and payments, and follow each order from placement to arrival.
          </p>
          <span className="border-l-2 border-red-500 pl-4 text-md lg:text-xl text-neutral-500">
            Stack: React Native, Expo, TypeScript, Expo Router, React Query,
            Google Maps, Firebase, Paystack, and secure device storage.
          </span>
          <AppStoreButtons app="customer" />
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

export default PumpnowCustomer;
