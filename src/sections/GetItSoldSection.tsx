import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import Autoplay from "embla-carousel-autoplay"

const GetItSoldSection = () => {
  const carouselItems = [
    {
      image: "https://img1.wsimg.com/isteam/stock/3395/:/cr=t:11.02%25,l:0%25,w:100%25,h:77.95%25/rs=w:600,h:300,cg:true",
      title: "Top Residential Sales Last 5 Years",
      description:
        "We helped nearly 90 clients in 2021, and closed 28.5 million in sales!\n\nOur team works hard everyday to grow and learn, so that we may continue to excel in our market. Our clients deserve our best, & we want to make sure our best is better every year.",
    },
    {
      image: "https://img1.wsimg.com/isteam/stock/107927/:/rs=w:600,h:300,cg:true,m/cr=w:600,h:300",
      title: "Don’t Just List It… Get It SOLD!",
      description:
        "We exhaust every avenue to ensure our listings are at the fingertips of every possible buyer, getting you top dollar for your home.",
    },
    {
      image: "https://img1.wsimg.com/isteam/stock/107927/:/rs=w:600,h:300,cg:true,m/cr=w:600,h:300",
      title: "Guide to Buyers",
      description:
        "Nobody knows the market like we do. Enjoy having a pro at your service — market analysis, upgrade lists, contractors on speed dial, & more!",
    },
  ]

  const galleryImages = [
    "https://img1.wsimg.com/isteam/ip/067a4d42-19e8-46d9-9bed-578bf62dd44e/4460%20Roseworthy-52.jpg-SMALL.JPG/:/rs=w:984,h:655",
    "https://img1.wsimg.com/isteam/ip/067a4d42-19e8-46d9-9bed-578bf62dd44e/5570%20Ailanto-14.jpg-SMALL.JPG/:/cr=t:0%25,l:0.05%25,w:99.9%25,h:99.9%25/rs=w:984,h:655",
    "https://img1.wsimg.com/isteam/ip/067a4d42-19e8-46d9-9bed-578bf62dd44e/5570%20Ailanto-45.jpg-SMALL.JPG/:/rs=w:984,h:655",
    "https://img1.wsimg.com/isteam/ip/067a4d42-19e8-46d9-9bed-578bf62dd44e/5570%20Ailanto-50.jpg-SMALL.JPG/:/rs=w:984,h:655",
    "https://img1.wsimg.com/isteam/ip/067a4d42-19e8-46d9-9bed-578bf62dd44e/4787%20E%20Beacon%20Ridge-54.jpg-SMALL.JPG/:/rs=w:984,h:655",
    "https://img1.wsimg.com/isteam/ip/067a4d42-19e8-46d9-9bed-578bf62dd44e/4787%20E%20Beacon%20Ridge-53.jpg-SMALL.JPG/:/rs=w:984,h:656",
    "https://img1.wsimg.com/isteam/ip/067a4d42-19e8-46d9-9bed-578bf62dd44e/4787%20E%20Beacon%20Ridge-41.jpg-SMALL.JPG/:/rs=w:984,h:656"
  ]

  return (
    <section className="bg-black overflow-x-hidden text-white py-14 md:py-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-cinzel text-2xl sm:text-3xl text-center mb-8 md:mb-12">
          GET IT SOLD
        </h2>

        <Carousel className="relative">
          <CarouselContent>
            {carouselItems.map((item, index) => (
              <CarouselItem key={index}>
                <div className="grid gap-8 md:grid-cols-2 items-center">
                  {/* Image */}
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-[220px] sm:h-[280px] md:h-[300px] rounded-xl object-cover"
                  />

                  {/* Text */}
                  <div className="space-y-4 sm:space-y-6 text-center md:text-left">
                    <h3 className="font-cinzel text-xl sm:text-2xl">
                      {item.title}
                    </h3>

                    <p className="text-sm sm:text-base leading-relaxed whitespace-pre-line">
                      {item.description}
                    </p>

                    <button className="inline-block border border-white px-6 py-2 text-sm tracking-wide hover:bg-white hover:text-black transition rounded-full">
                      Learn More
                    </button>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>

          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>

      {/* Gallery */}
      <div className="max-w-6xl mx-auto mt-16 md:mt-24">
        <h2 className="font-cinzel text-2xl sm:text-3xl text-center mb-6 md:mb-8">
          OUR GALLERY
        </h2>

        <Carousel
          opts={{ loop: true }}
          plugins={[
            Autoplay({
              delay: 2000,
            }),
          ]}
          className="relative"
        >
          <CarouselContent>
            {galleryImages.map((img, index) => (
              <CarouselItem key={index}>
                <img
                  src={img}
                  alt="Gallery image"
                  className="w-full h-[260px] sm:h-[360px] md:h-[500px] rounded-xl object-cover"
                />
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
    </section>
  )
}

export default GetItSoldSection

