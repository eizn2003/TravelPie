import { FaGlobeAmericas } from "react-icons/fa";
import { IoIosPricetag } from "react-icons/io";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";

const aboutImg1 =
  "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=821&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
const aboutImg2 =
  "https://images.unsplash.com/photo-1707343848552-893e05dba6ac?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDF8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

export const About = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      delay: 200,
      once: true,
    });
  }, []);

  return (
    <div
      id="about"
      className="font-montserrat flex lg:flex-row flex-col justify-content items-center gap-15 lg:px-22 px-5 lg:py-22 py-20"
    >
      <div className="w-full lg:w-[50%] flex flex-col justify-center items-start">
        <img
          data-aos="zoom-in"
          data-aos-delay="200"
          src={aboutImg1}
          alt="About TravelPie"
          className="rounded-md w-full"
        />
        <img
          data-aos="zoom-in"
          data-aos-delay="300"
          src={aboutImg2}
          alt="About TravelPie"
          className="rounded-md w-[50%] border-10 border-white -mt-42.5 -ml-7.5 -rotate-5"
        />
      </div>
      <div className="w-full lg:w-[50%] flex flex-col gap-5">
        <h2
          data-aos="fade-up"
          data-aos-delay="400"
          className="text-md font-bold lg:mt-0 mt-15 text-gray-600"
        >
          About Us
        </h2>
        <h1
          data-aos="fade-up"
          data-aos-delay="400"
          className="lg:text-3xl font-bold text-black"
        >
          Embark on a journey of discovery with TravelPie, where every trip is
          an adventure waiting to happen.
        </h1>
        <p
          data-aos="fade-up"
          data-aos-delay="500"
          className="text-gray-700 font-semibold"
        >
          Welcome to TravelPie! We are a passionate team of travel enthusiasts
          dedicated to providing you with the best travel experiences.
        </p>
        <p
          data-aos="fade-up"
          data-aos-delay="500"
          className="text-gray-700 font-semibold"
        >
          Join us on this exciting journey and discover the world with TravelPie
          by your side.
        </p>
        <hr
          data-aos="fade-up"
          data-aos-delay="500"
          className="border-gray-300 w-full border-t "
        />
        <div
          data-aos="fade-up"
          data-aos-delay="500"
          id="iconbox"
          className="w-full grid lg:grid-cols-2 grid-cols-1 justify-between items-center lg:gap-5 gap-10"
        >
          <div
            id="left"
            className="flex lg:flex-row flex-col justify-between lg:items-center items-start gap-4"
          >
            <div
              id="icon"
              className=" w-[20%] flex justify-center bg-orange-700 hover:bg-amber-500 cursor-pointer p-4 rounded-md tems-center gap-2"
            >
              <FaGlobeAmericas className="text-white text-lg" />
            </div>
            <div
              id="text"
              className=" w-[80%]flex flex-col justify-center items-start gap-2"
            >
              <h3 className="text-md font-bold text-black">
                Global Destinations
              </h3>
              <p className="text-gray-700 text-sm">
                Explore a wide range of destinations worldwide.
              </p>
            </div>
          </div>
          <div
            id="right"
            className="flex lg:flex-row flex-col justify-between lg:items-center items-start gap-4"
          >
            <div
              id="icon"
              className=" w-[20%] flex justify-center bg-orange-700 hover:bg-amber-500 cursor-pointer p-4 rounded-md tems-center gap-2"
            >
              <IoIosPricetag className="text-white text-lg" />
            </div>
            <div className=" w-[80%]flex flex-col justify-center items-start gap-2">
              <h3 className="text-md font-bold text-black">
                Affordable Prices
              </h3>
              <p className="text-gray-700 text-sm">We offer fair prices.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
