const ServicesSection = () => {
  const services = [
    {
      title: "Real Estate Done Right",
      description:
        "Nervous about your property adventure? Don’t be. Whether you're getting ready to buy or sell your residence, looking at investment properties, or just curious about the markets, our team ensures you get the best experience possible.",
      image:
        "https://img1.wsimg.com/isteam/stock/12792/:/rs=w:365,h:365,cg:true,m/cr=w:365,h:365",
    },
    {
      title: "Commercial & Residential",
      description:
        "If you have questions about affordability, credit, legal matters, or income, trust us to connect you with the right resources and guide you through every step of the process.",
      image:
        "https://img1.wsimg.com/isteam/stock/43920/:/rs=w:365,h:365,cg:true,m/cr=w:365,h:365",
    },
    {
      title: "Rely on Expertise",
      description:
        "If you have questions about affordability, credit, and loan options, trust us to connect you with the right people to get the answers you need in a timely fashion. We make sure you feel confident and educated every step of the way.",
      image:
        "https://img1.wsimg.com/isteam/stock/kayaJdA/:/rs=w:365,h:365,cg:true,m/cr=w:365,h:365",
    },
  ]

  return (
    <section className="bg-primary py-16 md:py-24 px-4 sm:px-6">
      {/* Logos */}
      <div className="flex flex-wrap justify-center gap-8 sm:gap-12 md:gap-20 mb-16 md:mb-44">
        <img
          className="w-16 sm:w-20"
          src="https://img1.wsimg.com/isteam/ip/067a4d42-19e8-46d9-9bed-578bf62dd44e/BIG%20CIRCLE%202.png/:/rs=w:100,h:100,cg:true,m/cr=w:100,h:100"
        />
        <img
          className="w-16 sm:w-20"
          src="https://img1.wsimg.com/isteam/ip/067a4d42-19e8-46d9-9bed-578bf62dd44e/Equal%20Housing%20Logo.png/:/rs=w:100,h:100,cg:true"
        />
        <img
          className="w-16 sm:w-20"
          src="https://img1.wsimg.com/isteam/ip/067a4d42-19e8-46d9-9bed-578bf62dd44e/Realtor%20Pin.jpg/:/rs=w:112,h:100,cg:true"
        />
        <img
          className="w-16 sm:w-20"
          src="https://img1.wsimg.com/isteam/ip/067a4d42-19e8-46d9-9bed-578bf62dd44e/Chamber.jpg/:/rs=w:100,h:100,cg:true,m/cr=w:100,h:100"
        />
      </div>

      {/* Services */}
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="font-cinzel text-2xl sm:text-3xl mb-8 md:mb-12">
          OUR SERVICES
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-10">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-black/10 p-6 sm:p-8 flex flex-col rounded-xl items-center text-center transition hover:bg-black/20"
            >
              <img
                src={service.image}
                alt={service.title}
                className="w-28 h-28 sm:w-32 sm:h-32 md:w-40 md:h-40 object-cover mb-4 sm:mb-6 rounded-xl"
              />

              <h3 className="font-cinzel text-lg sm:text-xl mb-3 sm:mb-4">
                {service.title}
              </h3>

              <p className="text-sm sm:text-base leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ServicesSection

