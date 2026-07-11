import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

export const Hero = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      delay: 200,
      once: false,
    });
  }, []);
  return (
    <div
      id="hero"
      className="relative w-full lg:h-screen py-30 h-auto bg-cover bg-center z-20"
      style={{
        backgroundImage: `url(
          "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        )`,
      }}
    >
      {/*Black overlay*/}
      <div className="absolute inset-0 bg-black/50"></div>

      {/*Content*/}
      <div className="w-full h-full relative z-10 flex flex-col justify-center items-center text-white gap-6 px-6">
        <h1
          data-aos="zoom-in"
          data-aos-delay="1000"
          className="text-center text-4xl lg:text-7xl capitalize font-montserrat font-bold"
        >
          Explore the World with TravelPie <br /> Discover New Horizons
        </h1>

        <p
          data-aos="fade-up"
          data-aos-delay="1200"
          className="text-center text-lg lg:text-xl max-w-2xl mt-9"
        >
          Embark on a journey of discovery with TravelPie, where every trip is
          an adventure waiting to happen.
        </p>

        <button
          data-aos="fade-up"
          data-aos-delay="1400"
          className="bg-orange-700 hover:bg-orange-600 transition-colors duration-1000 font-bold py-2 px-4 rounded cursor-pointer"
        >
          Book Now
        </button>
      </div>
    </div>
  );
};
