'use client';

import { motion } from 'framer-motion';
import SmoothScroll from '@/components/SmoothScroll';
import ParallaxFooter from '@/components/ParallaxFooter';

export default function ContactPage() {
  return (
    <SmoothScroll>
      <main className="relative min-h-screen z-10 text-white bg-navy-deep pt-40 pb-40 overflow-hidden">

        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_70%_50%,white_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-20 relative z-10">

          <div>
            <motion.h1
              initial={{ x: -100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, type: "spring" }}
              className="text-display text-5xl md:text-7xl font-bold uppercase tracking-tight mb-8"
            >
              Let's <br />
              <span className="text-primary">Connect.</span>
            </motion.h1>

            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-10 mt-16"
            >

              {/* Office Address */}
              <div>
                <h3 className="text-primary font-bold uppercase tracking-widest text-sm mb-2">
                  Office Address
                </h3>

                <p className="text-lg md:text-xl font-display leading-relaxed">
                  Tower No. 1, Flat No. 2002,
                  <br />
                  Lodha Bella Vita, NIBM Annexe,
                  <br />
                  Undri, Pune – 411060,
                  <br />
                  Maharashtra, India.
                </p>
              </div>

              {/* Correspondence Address */}
              <div>
                <h3 className="text-primary font-bold uppercase tracking-widest text-sm mb-2">
                  Correspondence Address
                </h3>

                <p className="text-lg md:text-xl font-display leading-relaxed">
                  205, Wide Angle Citadel Enclave,
                  <br />
                  B.T. Kawade Road, Ghorpadi,
                  <br />
                  Pune – 411001, Maharashtra, India.
                </p>
              </div>

              {/* Alternate Address */}
              <div>
                <h3 className="text-primary font-bold uppercase tracking-widest text-sm mb-2">
                  Alternate Address
                </h3>

                <p className="text-xs text-white/50 mb-2">
                  For Letters and Documentation Only
                </p>

                <p className="text-lg md:text-xl font-display leading-relaxed">
                  Flat No. 4, 5 & 6,
                  <br />
                  Laxmi Balaji Apartment,
                  <br />
                  Opp. Kawade Petrol Pump,
                  <br />
                  B.T. Kawade Road, Ghorpadi,
                  <br />
                  Pune – 411001, Maharashtra, India.
                </p>
              </div>

              {/* Contact Details */}
              <div>
                <h3 className="text-primary font-bold uppercase tracking-widest text-sm mb-2">
                  Contact
                </h3>

                <div className="flex flex-col gap-2 text-lg md:text-xl font-display">

                  <a
                    href="tel:+917557662002"
                    className="hover:text-primary transition-colors"
                  >
                    +91 7557662002
                  </a>

                  <a
                    href="tel:+918805755766"
                    className="hover:text-primary transition-colors"
                  >
                    +91 8805755766
                  </a>

                  <a
                    href="tel:+919096560708"
                    className="hover:text-primary transition-colors"
                  >
                    +91 9096560708
                  </a>

                  <a
                    href="mailto:terradrill.in@gmail.com"
                    className="text-white/80 hover:text-primary transition-colors break-all"
                  >
                    terradrill.in@gmail.com
                  </a>

                </div>
              </div>

              {/* Existing Registration Information */}
              <div>
                <h3 className="text-primary font-bold uppercase tracking-widest text-sm mb-2">
                  Registration Info
                </h3>

                <p className="text-sm md:text-base font-display text-white/80 mb-1">
                  GST NO: 27ASJPJ4888N1ZT
                </p>

                <p className="text-sm md:text-base font-display text-white/80">
                  Udyam No: UDYAM-MH-26-0104756
                </p>
              </div>

            </motion.div>
          </div>

          {/* Contact Form - Existing Design Preserved */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="glass p-12 rounded-3xl border border-white/10"
          >

            <form className="space-y-8 flex flex-col">

              <div>
                <label className="text-xs uppercase tracking-widest font-bold text-white/50 mb-2 block">
                  Name
                </label>

                <input
                  type="text"
                  className="w-full bg-transparent border-b-2 border-white/20 focus:border-primary text-white text-xl py-2 outline-none transition-colors"
                />
              </div>

              <div>
                <label className="text-xs uppercase tracking-widest font-bold text-white/50 mb-2 block">
                  Email
                </label>

                <input
                  type="email"
                  className="w-full bg-transparent border-b-2 border-white/20 focus:border-primary text-white text-xl py-2 outline-none transition-colors"
                />
              </div>

              <div>
                <label className="text-xs uppercase tracking-widest font-bold text-white/50 mb-2 block">
                  Message
                </label>

                <textarea
                  rows={4}
                  className="w-full bg-transparent border-b-2 border-white/20 focus:border-primary text-white text-xl py-2 outline-none transition-colors resize-none"
                />
              </div>

              <button
                type="button"
                className="self-start mt-8 bg-primary text-navy-deep px-10 py-4 font-bold uppercase tracking-widest hover:bg-white transition-colors"
              >
                Send Message
              </button>

            </form>
          </motion.div>

        </div>
      </main>

      <ParallaxFooter />
    </SmoothScroll>
  );
}
