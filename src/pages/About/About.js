import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Breadcrumbs from "../../components/pageProps/Breadcrumbs";
import { motion } from "framer-motion";
import { FiCheckCircle, FiTruck, FiShield, FiPhoneCall, FiAward } from "react-icons/fi";

const About = () => {
  const location = useLocation();
  const [prevLocation, setPrevLocation] = useState("");
  
  useEffect(() => {
    if (location.state && location.state.data) {
      setPrevLocation(location.state.data);
    }
  }, [location]);

  const stats = [
    { label: "Happy Customers", value: "15K+" },
    { label: "Products Catalog", value: "500+" },
    { label: "Orders Shipped", value: "30K+" },
    { label: "Countries Served", value: "45+" }
  ];

  const valueCards = [
    {
      title: "Quality Products",
      desc: "Curated collection of top-tier, certified products crafted from finest premium materials.",
      icon: <FiAward className="w-6 h-6 text-neutral-800" />
    },
    {
      title: "Fast Delivery",
      desc: "Express global shipping pipelines designed to deliver packages directly to your doorstep in days.",
      icon: <FiTruck className="w-6 h-6 text-neutral-800" />
    },
    {
      title: "Secure Payments",
      desc: "Robust 256-bit encrypted checkout servers guaranteeing complete security for transaction data.",
      icon: <FiShield className="w-6 h-6 text-neutral-800" />
    },
    {
      title: "Customer Support",
      desc: "Dedicated 24/7 technical customer support staff ready to resolve any requests or issues.",
      icon: <FiPhoneCall className="w-6 h-6 text-neutral-800" />
    }
  ];

  const milestones = [
    { year: "2020", title: "Company Launch", desc: "Started as a tiny collective of minimalist designers in New York." },
    { year: "2022", title: "Growth & Redesign", desc: "Expanded the product catalog and established nationwide fulfilment hubs." },
    { year: "2024", title: "Global Expansion", desc: "Crossed borders to ship products to customers in over 40 countries." },
    { year: "Present", title: "Ecommerce Standard", desc: "Pioneering premium retail experiences with sustainable practices." }
  ];

  const testimonials = [
    {
      name: "Sophia Martinez",
      role: "Lifestyle Blogger",
      text: "Orebi's collection transformed my apartment. The minimalist style, premium quality, and prompt customer support are unmatched."
    },
    {
      name: "Marcus Vance",
      role: "Creative Director",
      text: "Finding high-quality tech accessories with minimal branding is tough. Orebi delivers beautiful, functional design every single time."
    },
    {
      name: "Emily Watson",
      role: "Verified Buyer",
      text: "The checkout was smooth, the shipping was lightning fast, and the products feel extremely premium. Highly recommended!"
    }
  ];

  return (
    <div className="max-w-container mx-auto px-4 pb-20 bg-neutral-50/20">
      <div className="py-6">
        <Breadcrumbs title="About" prevLocation={prevLocation} />
      </div>

      {/* SECTION 1: HERO SECTION */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center py-10">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-6"
        >
          <span className="text-sm font-semibold tracking-widest text-neutral-400 uppercase">
            Our Mission
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-neutral-900 tracking-tight leading-tight">
            Redefining Contemporary Style.
          </h1>
          <p className="text-neutral-500 text-base md:text-lg leading-relaxed">
            <span className="text-neutral-800 font-semibold">Orebi</span> is one of the world's leading ecommerce brands and is internationally recognized for celebrating the essence of classic Worldwide cool looking style.
          </p>
          <p className="text-neutral-500 text-sm md:text-base leading-relaxed">
            We believe that premium quality products shouldn't be a luxury. Our goal is to bring sophistication, simplicity, and premium utility to your daily life by designing products that stand the test of time.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative rounded-3xl overflow-hidden shadow-2xl h-[350px] sm:h-[450px] bg-neutral-100 flex items-center justify-center p-8 border border-neutral-200"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-neutral-900/10 to-transparent z-10" />
          <span className="text-xl md:text-3xl font-extrabold text-neutral-400 font-titleFont select-none">
            OREBI CREATIVE STUDIO
          </span>
        </motion.div>
      </div>

      {/* SECTION 2: STATS */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 py-12 border-y border-neutral-100 my-16 bg-white rounded-3xl shadow-sm p-8 border border-neutral-50">
        {stats.map((stat, idx) => (
          <div key={idx} className="flex flex-col items-center justify-center text-center p-4">
            <span className="text-3xl md:text-4xl lg:text-5xl font-black text-neutral-900 font-titleFont">
              {stat.value}
            </span>
            <span className="text-xs md:text-sm font-semibold text-neutral-400 mt-2">
              {stat.label}
            </span>
          </div>
        ))}
      </div>

      {/* SECTION 3: WHY CHOOSE US */}
      <div className="py-12">
        <div className="text-center max-w-xl mx-auto mb-16 flex flex-col gap-3">
          <span className="text-sm font-semibold tracking-widest text-neutral-400 uppercase">
            Values
          </span>
          <h2 className="text-3xl font-bold text-neutral-900">Why Customers Love Us</h2>
          <p className="text-neutral-500 text-sm">
            We dedicate our production lines to meet the highest expectations of quality and customer experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {valueCards.map((card, idx) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              key={idx}
              className="bg-white border border-neutral-100 rounded-3xl p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-12 h-12 bg-neutral-50 border border-neutral-100 rounded-2xl flex items-center justify-center mb-6">
                {card.icon}
              </div>
              <h3 className="font-bold text-lg text-neutral-900 mb-3">{card.title}</h3>
              <p className="text-neutral-500 text-sm leading-relaxed">{card.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* SECTION 4: TIMELINE */}
      <div className="py-16 mt-12">
        <div className="text-center max-w-xl mx-auto mb-16 flex flex-col gap-3">
          <span className="text-sm font-semibold tracking-widest text-neutral-400 uppercase">
            History
          </span>
          <h2 className="text-3xl font-bold text-neutral-900">Our Journey Timeline</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {milestones.map((item, idx) => (
            <div key={idx} className="flex flex-col relative pt-8 border-t border-neutral-200">
              <span className="absolute -top-3.5 bg-neutral-900 text-white font-bold text-xs px-3 py-1 rounded-full">
                {item.year}
              </span>
              <h3 className="font-bold text-lg text-neutral-900 mb-2 mt-4">{item.title}</h3>
              <p className="text-neutral-500 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* SECTION 5: TESTIMONIALS */}
      <div className="py-16 bg-neutral-900 text-white rounded-3xl p-8 md:p-16 my-16 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl pointer-events-none" />
        <div className="text-center max-w-xl mx-auto mb-12 flex flex-col gap-3">
          <span className="text-sm font-semibold tracking-widest text-neutral-400 uppercase">
            Testimonials
          </span>
          <h2 className="text-3xl font-bold">What Our Customers Say</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((test, idx) => (
            <div key={idx} className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm">
              <p className="italic text-neutral-300 text-sm mb-6 leading-relaxed">
                "{test.text}"
              </p>
              <div>
                <h4 className="font-bold text-sm">{test.name}</h4>
                <p className="text-xs text-neutral-400 mt-0.5">{test.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* SECTION 6: CALL TO ACTION */}
      <div className="text-center py-10 bg-white border border-neutral-100 rounded-3xl p-8 md:p-16 shadow-sm border border-neutral-50 flex flex-col items-center gap-6">
        <h2 className="text-3xl font-extrabold text-neutral-900">
          Ready to Upgrade Your Lifestyle?
        </h2>
        <p className="text-neutral-500 text-sm max-w-md">
          Explore our collection of furniture, smart accessories, apparel, and premium bags now.
        </p>
        <div className="flex gap-4">
          <Link to="/shop">
            <button className="px-8 py-4 bg-neutral-950 hover:bg-neutral-800 text-white font-semibold rounded-full shadow-lg shadow-black/5 active:scale-95 transition-all duration-200">
              Continue Shopping
            </button>
          </Link>
          <Link to="/offer">
            <button className="px-8 py-4 border border-neutral-200 hover:border-neutral-300 hover:bg-neutral-50 text-neutral-700 hover:text-black font-semibold rounded-full active:scale-95 transition-all duration-200">
              Explore Collection
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default About;
