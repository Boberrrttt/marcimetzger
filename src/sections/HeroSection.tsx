import { motion } from "motion/react";

const HeroSection = () => {
  return (
    <section
      className="relative flex flex-col justify-center items-center bg-cover bg-fixed bg-center h-[60vh] sm:h-[70vh] md:h-[80vh] bg-[url('https://img1.wsimg.com/isteam/ip/067a4d42-19e8-46d9-9bed-578bf62dd44e/mtn%20falls%20pond.jpg/:/rs=w:1535,m')]"
    >
      {/* Overlay */}
      <div className="absolute w-full h-full bg-black/20" />

      <motion.div
        className="flex flex-col items-center text-center z-20 px-4 sm:px-6"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9 }}
        viewport={{ once: true }}
      >
        <p className="font-sans text-white text-lg sm:text-xl md:text-2xl mb-2 sm:mb-3">
          MARCI METZGER - THE RIDGE REALTY GROUP
        </p>

        <p className="font-cinzel text-white text-3xl sm:text-5xl md:text-6xl leading-tight sm:leading-snug md:leading-tight">
          Pahrump Realtor
        </p>

        <button className="mt-6 sm:mt-8 bg-white rounded-full px-5 sm:px-6 md:px-7 py-2 sm:py-3 font-bold text-sm sm:text-base md:text-lg hover:bg-[#F5F5F5] transition-colors duration-300">
          CALL NOW
        </button>
      </motion.div>
    </section>
  );
};

export default HeroSection;

