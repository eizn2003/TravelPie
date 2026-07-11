import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
import { FaPlay } from "react-icons/fa";

const servicesImg1 =
  "https://plus.unsplash.com/premium_photo-1668883189361-9c754861dbd6?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
const servicesImg2 =
  "https://plus.unsplash.com/premium_photo-1661919210043-fd847a58522d?q=80&w=871&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
const servicesImg3 =
  "https://plus.unsplash.com/premium_photo-1661891622579-bee76e28c304?q=80&w=881&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
const servicesImg4 =
  "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
const servicesImg5 =
  "https://images.unsplash.com/photo-1468413253725-0d5181091126?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
const servicesImg6 =
  "https://plus.unsplash.com/premium_photo-1661964177687-57387c2cbd14?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

export const Services = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      delay: 200,
      once: true,
    });
  }, []);

  return (
    <div
      id="services"
      className="font-montserrat w-full bg-gray-200 lg:px-22 px-5 lg:py-22 py-20 flex flex-col justify-between lg:items-center items-left gap-5"
    >
      <h1
        data-aos="fade-up"
        data-aos-delay="100"
        className="lg:text-5xl text-3xl font-montserrat font-semibold"
      >
        Discover Your Next Dream Destination
      </h1>
      <p
        data-aos="fade-up"
        data-aos-delay="200"
        className="text-gray-700 font-semibold lg:w-[60%] w-full lg:text-center text-left"
      >
        Explore our range of services and find the perfect trip for you.
      </p>
      <hr
        data-aos="fade-up"
        data-aos-delay="300"
        className="border-2 border-orange-700 lg:w-[7%] w-[20%]"
      />

      {/* Services Grid */}
      {/*First Row*/}
      <div
        data-aos="zoom-in"
        data-aos-delay="400"
        id="first-row"
        className="w-full flex lg:flex-row flex-col justify-between items-center gap-5 mt-5"
      >
        <div
          id="left"
          className="lg:w-[50%] w-full flex lg:flex-row flex-col justify-between items-center gap-5"
        >
          <div
            style={{ backgroundImage: `url(${servicesImg1})` }}
            className="relative bg-cover bg-center rounded-md w-full h-[350px] p-8 flex justify-center items-end"
          >
            {/*Gradient Overlay*/}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/40 to-white/10 rounded-md"></div>
            {/*Gradient End*/}
            <div className="relative z-10 w-full flex lg:flex-row flex-col justify-between items-start lg:gap-1 gap-3">
              <div className="lg:w-[80%] w-full">
                <h1 className="text-white text-2xl font-semibold">
                  Padar Island
                </h1>
                <p className="text-white text-lg">Indonesia</p>
              </div>
              <div className="w-[20%] bg-white rounded-full flex justify-center items-center p-3">
                <FaPlay className="lg:text-2xl text-xl" />
              </div>
            </div>
          </div>
          <div
            style={{ backgroundImage: `url(${servicesImg2})` }}
            className="relative bg-cover bg-center rounded-md w-full h-[350px] p-8 flex justify-center items-end"
          >
            {/*Gradient Overlay*/}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/40 to-white/10 rounded-md"></div>
            {/*Gradient End*/}
            <div className="relative z-10 w-full flex lg:flex-row flex-col justify-between items-start lg:gap-1 gap-3">
              <div className="lg:w-[80%] w-full">
                <h1 className="text-white text-2xl font-semibold">Paris</h1>
                <p className="text-white text-lg">France</p>
              </div>
              <div className="w-[20%] bg-white rounded-full flex justify-center items-center p-3">
                <FaPlay className="lg:text-2xl text-xl" />
              </div>
            </div>
          </div>
        </div>

        {/*Right Bigger one*/}

        <div id="right" className="lg:w-[50%] w-full">
          <div
            style={{ backgroundImage: `url(${servicesImg3})` }}
            className="relative bg-cover bg-center rounded-md w-full h-[350px] p-8 flex justify-center items-end"
          >
            {/*Gradient Overlay*/}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/40 to-white/10 rounded-md"></div>
            {/*Gradient End*/}
            <div className="relative z-10 w-full flex lg:flex-row flex-col justify-between items-start lg:gap-1 gap-3">
              <div className="lg:w-[80%] w-full">
                <h1 className="text-white text-2xl font-semibold">
                  Pyramids of Giza
                </h1>
                <p className="text-white text-lg">Egypt</p>
              </div>
              <div className="lg:w-[10%] w-[20%] bg-white rounded-full flex justify-center items-center p-3">
                <FaPlay className="lg:text-2xl text-xl" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/*Second Row*/}

      <div
        data-aos="zoom-in"
        data-aos-delay="400"
        id="second-row"
        className="w-full flex flex-col lg:flex-row-reverse justify-between items-center gap-5 mt-5"
      >
        <div
          id="left"
          className="lg:w-[50%] w-full flex lg:flex-row flex-col justify-between items-center gap-5"
        >
          <div
            style={{ backgroundImage: `url(${servicesImg4})` }}
            className="relative bg-cover bg-center rounded-md w-full h-[350px] p-8 flex justify-center items-end"
          >
            {/*Gradient Overlay*/}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/40 to-white/10 rounded-md"></div>
            {/*Gradient End*/}
            <div className="relative z-10 w-full flex lg:flex-row flex-col justify-between items-start lg:gap-1 gap-3">
              <div className="lg:w-[80%] w-full">
                <h1 className="text-white text-2xl font-semibold">
                  Bali Beach
                </h1>
                <p className="text-white text-lg">Indonesia</p>
              </div>
              <div className="w-[20%] bg-white rounded-full flex justify-center items-center p-3">
                <FaPlay className="lg:text-2xl text-xl" />
              </div>
            </div>
          </div>
          <div
            style={{ backgroundImage: `url(${servicesImg5})` }}
            className="relative bg-cover bg-center rounded-md w-full h-[350px] p-8 flex justify-center items-end"
          >
            {/*Gradient Overlay*/}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/40 to-white/10 rounded-md"></div>
            {/*Gradient End*/}
            <div className="relative z-10 w-full flex lg:flex-row flex-col justify-between items-start lg:gap-1 gap-3">
              <div className="lg:w-[80%] w-full">
                <h1 className="text-white text-2xl font-semibold">Caribbean Beach</h1>
                <p className="text-white text-lg">Caribbean</p>
              </div>
              <div className="w-[20%] bg-white rounded-full flex justify-center items-center p-3">
                <FaPlay className="lg:text-2xl text-xl" />
              </div>
            </div>
          </div>
        </div>

        {/*Right Bigger one*/}

        <div id="right" className="lg:w-[50%] w-full">
          <div
            style={{ backgroundImage: `url(${servicesImg6})` }}
            className="relative bg-cover bg-center rounded-md w-full h-[350px] p-8 flex justify-center items-end"
          >
            {/*Gradient Overlay*/}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/40 to-white/10 rounded-md"></div>
            {/*Gradient End*/}
            <div className="relative z-10 w-full flex lg:flex-row flex-col justify-between items-start lg:gap-1 gap-3">
              <div className="lg:w-[80%] w-full">
                <h1 className="text-white text-2xl font-semibold">
                  Pyramids of Giza
                </h1>
                <p className="text-white text-lg">Egypt</p>
              </div>
              <div className="lg:w-[10%] w-[20%] bg-white rounded-full flex justify-center items-center p-3">
                <FaPlay className="lg:text-2xl text-xl" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
