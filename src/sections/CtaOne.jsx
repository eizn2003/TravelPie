import AOS from "aos";
import "aos/dist/aos.css";
import { FaPlay } from "react-icons/fa";
import { useEffect } from "react";

const ctaOneImg =
  "https://images.unsplash.com/photo-1488085061387-422e29b40080?q=80&w=1031&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

export const CtaOne = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      delay: 200,
      once: true,
    });
  }, []);
  return (
    <div
      id="cta-one"
      style={{ backgroundImage: `url(${ctaOneImg})` }}
      className="relative w-full lg:h-125 h-auto lg:p-22 p-10 flex flex-col justify-center items-center gap-5 bg-cover bg-center"
    >
        <div className="absolute inset-0 w-full h-full bg-black/50"></div>
        <div className="relative z-10 flex flex-col justify-cnter items-center">
            <h1 data-aos="zoom-in" data-aos-delay="100" className="text-white text-2xl font-bold text-center mb-15 lg:text-5xl">
              Ready to Embark on Your Next Adventure?
            </h1>
            <p data-aos="fade-up" data-aos-delay="200" className="text-white lg:w-[50%] w-full text-lg text-center">
                Discover the world with TravelPie. Book your dream vacation today and create memories that will last a lifetime.
            </p>
            <div data-aos="fade-up" data-aos-delay="300" className="bg-white lg:p-7 p-4 mt-5 rounded-full">
                <FaPlay />
            </div>
        </div>
    </div>
  );
};
