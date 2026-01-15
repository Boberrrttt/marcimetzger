import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix Leaflet marker icon issue
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

const ContactMapSection = () => {
  const position: [number, number] = [36.18399, -115.95526];

  return (
    <section className="bg-black px-6 md:px-12 py-16">
      <div className="mx-auto flex flex-col md:flex-row gap-12 items-stretch">

        {/* MAP */}
        <div className="w-full md:w-1/2 h-[450px] md:h-[650px] rounded-2xl overflow-hidden shadow-lg">
          <MapContainer
            center={position}
            zoom={13}
            className="h-full w-full z-20"
          >
            <TileLayer
              attribution='&copy; OpenStreetMap contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <Marker position={position}>
              <Popup>
                3190 HW-160, Suite F<br />
                Pahrump, Nevada 89048
              </Popup>
            </Marker>
          </MapContainer>
        </div>

        {/* CONTACT CARD */}
        <div className="w-full md:w-1/2 bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-3xl font-cinzel font-bold mb-2">
            Get in Touch
          </h2>
          <p className="text-sm text-gray-600 mb-8">
            Send us a message and we’ll get back to you shortly.
          </p>

          {/* TWO COLUMN LAYOUT */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

            {/* LEFT — FORM */}
            <form className="space-y-4">
              <input
                type="text"
                placeholder="Full Name"
                className="w-full border border-gray-300 px-4 py-2.5 rounded-md focus:outline-none focus:ring-2 focus:ring-black"
              />
              <input
                type="email"
                placeholder="Email Address"
                className="w-full border border-gray-300 px-4 py-2.5 rounded-md focus:outline-none focus:ring-2 focus:ring-black"
              />
              <textarea
                placeholder="Your Message"
                className="w-full border border-gray-300 px-4 py-2.5 rounded-md h-28 resize-none focus:outline-none focus:ring-2 focus:ring-black"
              />
              <button
                type="submit"
                className="w-full bg-black text-white py-3 rounded-full font-cinzel font-semibold tracking-wide hover:bg-green-600 transition"
              >
                Send Message
              </button>
            </form>

            {/* RIGHT — DETAILS */}
            <div className="text-sm font-cinzel text-black">

              <div className='mb-4'>
                <p className="font-semibold">Marci Metzger</p>
                <p className="uppercase text-xs tracking-widest text-gray-500">
                  The Ridge Realty Group
                </p>
              </div>

              <p className="leading-relaxed mb-4 text-gray-700">
                3190 HW-160, Suite F<br />
                Pahrump, Nevada 89048<br />
                United States
              </p>

              <p className="font-medium text-black">
                (206) 919-6886
              </p>

              <div className='mb-4'>
                <p className="font-semibold">Office Hours</p>
                <p className="text-gray-700">Open daily</p>
                <p className="text-gray-700">8:00 am – 7:00 pm</p>
              </div>

              <button
                className="text-center bg-green-500 w-full mt-7 text-white py-3 rounded-full font-semibold font-bold hover:bg-green-600 transition"
              >
                Message on WhatsApp
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactMapSection;

