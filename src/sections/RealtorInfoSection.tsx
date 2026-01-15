import { motion } from "motion/react";

const RealtorInfoSection = () => {
  return (
    <section className="bg-primary py-24">
      <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row items-center gap-16">

        {/* Text Content */}
        <motion.div
          className="flex-1 space-y-6 text-black"
          initial={{ opacity: 0, x: -60 }}  
          whileInView={{ opacity: 1, x: 0 }} 
          transition={{ duration: 0.9 }}
          viewport={{ once: true }}
        >
          <h2 className="font-cinzel text-4xl tracking-wide">
            Marci Metzger
          </h2>

          <p className="uppercase text-sm tracking-[0.3em]">
            Realtor for Nearly Three Decades
          </p>

          <div className="w-20 h-[1px] bg-black" />

          <p className="text-base leading-relaxed text-justify max-w-xl">
            Marci Metzger is known for her deep local market knowledge, strong
            negotiation skills, and commitment to delivering a smooth,
            stress-free experience. Whether buying or selling, she provides
            honest guidance and personalized service at every stage of the
            transaction.
          </p>

          <div className="flex flex-wrap gap-8 text-sm pt-4">
            <span>25+ Years Experience</span>
            <span>Local Market Expert</span>
            <span>Client-Focused Service</span>
          </div>

          <button className="mt-8 px-8 py-3 rounded-full border border-black text-black tracking-wide hover:bg-black hover:text-white transition duration-300">
            Schedule a Consultation
          </button>
        </motion.div>

        {/* Image */}
        <motion.div
          className="flex-1 flex justify-center"
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9 }}
          viewport={{ once: true }}
        >
          <img
            className="w-[360px] h-[360px] object-cover shadow-md rounded-2xl"
            src="https://img1.wsimg.com/isteam/ip/067a4d42-19e8-46d9-9bed-578bf62dd44e/photo-5db79f9.jpg/:/cr=t:14.65%25,l:0%25,w:100%25,h:66.64%25/rs=w:365,h:365,cg:true"
            alt="Marci Metzger Realtor"
          />
        </motion.div>

      </div>
    </section>
  )
}

export default RealtorInfoSection;

