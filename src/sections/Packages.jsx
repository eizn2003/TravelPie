import { travelPackages } from "../export";
import { MdOutlineDateRange } from "react-icons/md";
import { FaUsers } from "react-icons/fa";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";

export const Packages = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      delay: 200,
      once: true,
    });
  }, []);

  return (
    <div
      id="packages"
      className="w-full bg-gray-200 lg:px-22 px-5 lg:py-22 py-20 flex flex-col justify-between lg:items-center items-left gap-10"
    >
      <div
        id="top"
        className="w-full flex lg:flex-row flex-col justify-between items-center lg:gap-20 gap 5"
      >
        <div>
          <h1
            data-aos="fade-up"
            data-aos-delay="200"
            className="lg:text-5xl text-3xl font-semibold text-black mb-7"
          >
            Explore Our Travel Packages
          </h1>
        </div>
        <div className="flex flex-col justify-between items-start gap-7">
          <p
            data-aos="fade-up"
            data-aos-delay="200"
            className="text-gray-500 w-full text-left"
          >
            Discover our exclusive travel packages designed to make your journey
            unforgettable. From tropical paradises to cultural hotspots, we have
            the perfect package for every traveler.
          </p>
          <hr
            data-aos="fade-up"
            data-aos-delay="300"
            className="w-[15%] border-2 border-orange-600"
          />
        </div>
      </div>
      <div
        data-aos="fade-up"
        data-aos-delay="300"
        id="bottom"
        className="w-full"
      >
        <div className="w-full grid lg:grid-cols-3 grid-cols-1 justify-between items-start gap-10 mt-10">
          {travelPackages.map((pkg, index) => (
            <div
              key={index}
              className="w-full flex flex-col justify-between items-start"
            >
              <div
                id="imagebox"
                style={{ backgroundImage: `url(${pkg.image})` }}
                className="bg-cover bg-center h-75 w-full rounded-t-md relative"
              >
                <span className=" bg-orange-600 text-white absolute top-0 left-6 w-auto h-auto p-2 flex flex-col justify-center items-center rounded-b-md">
                  <span className="text-xl font-medium">{pkg.price}</span>
                </span>
              </div>
              <div id="content-box" className="w-full flex flex-col justify-between items-start bg-white p-7 gap-5 rounded-b-md">
                <h1 className="text-xl font-bold text-black w-[80%]">{pkg.name}</h1>
                <hr className="w-full border border-gray-100" />
                <div className="w-full flex justify-starts items-center gap-5">
                    <span><MdOutlineDateRange className="text-xl text-orange-600"/></span>
                    <span className="text-gray-500">{pkg.days }</span>
                    <span><FaUsers className="text-xl text-orange-600" /></span>
                    <span className="text-gray-500">{pkg.pax} guests</span>
                </div>
                <div className="text-md font-semibold">{pkg.about}</div>
                <button className="bg-orange-600 text-white py-2 px-4 rounded-md w-full cursor-pointer hover:bg-orange-700 transition duration-300">
                  {pkg.btn}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
