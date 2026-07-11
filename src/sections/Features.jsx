import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
import { Features } from "../export";

export const FeaturesUI = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      delay: 200,
      once: true,
    });
  }, []);
  return (
    <div
      id="features"
      className="w-full lg:px-22 px-5 lg:pt-22 pt-20  pb-45 flex flex-col justify-between items-center gap-5"
    >
      <h1
        data-aos="zoom-in"
        data-aos-delay="100"
        className="text-black text-2xl font-bold text-center mb-15 lg:text-5xl"
      >
        Why Choose TravelPie?
      </h1>
      <p
        data-aos="fade-up"
        data-aos-delay="200"
        className="text-black lg:w-[80%] w-full text-lg text-center"
      >
        At TravelPie, we offer unparalleled travel experiences tailored to your
        preferences. Our dedicated team ensures every journey is seamless,
        memorable, and filled with adventure.
      </p>
      <div data-aos="fade-up" data-aos-delay="300" className="grid lg:grid-cols-3 grid-cols-1 gap-5 mt-10">
        {Features.map((feature, index) => (
          <div
            key={index}
            className="flex flex-col justify-center items-center gap-5 p-5 border border-gray-300 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
          >
            <feature.icon className="text-4xl text-blue-500" />
            <h2 className="text-xl font-bold text-center">{feature.title}</h2>
            <p className="text-center">{feature.about}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
