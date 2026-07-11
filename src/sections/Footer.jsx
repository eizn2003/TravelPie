import { IoMail } from "react-icons/io5";
import { FaPhoneAlt } from "react-icons/fa";
import { AiFillInstagram } from "react-icons/ai";
import { FaFacebook, FaLinkedin, FaTwitter } from "react-icons/fa";

export const Footer = () => {
  return (
    <div
      id="contact"
      className="w-full bg-black lg:px-22 px-5 py-10 flex flex-col justify-center items-center gap-12"
    >
      {/* Top */}
      <div
        id="top"
        className="bg-[#046e8f] w-full lg:px-10 p-5 rounded-md flex lg:flex-row flex-col justify-between items-start -mt-30 gap-6"
      >
        <div className="lg:w-[70%] w-full flex flex-col justify-between items-startf gap-5">
          <h1 className="text-white text-2xl text-left lg:w-[60%] w-full font-semibold">
            Crafting Unforgettable Travel Experiences, One Journey at a Time
          </h1>
          <hr className="lg:w-[15%] w-[30%] border-2 border-orange-600" />
        </div>
        <div className="lg:w-[30%] w-full flex flex-col justify-between items-start gap-5">
          <h1 className="text-white text-xl font-semibold">
            Subscribe To Our Newsletter
          </h1>
          <div className="w-full flex lg:flex-row flex-col justify-start items-center gap-2">
            <input
              type="text"
              placeholder="Enter your email"
              className="w-full p-2 rounded-md bg-white text-black focus:outline-none"
            />
            <button className="bg-orange-600 text-white w-full px-4 py-2 rounded-md">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* Middle */}
      <div
        id="middle"
        className="text-white flex lg:flex-row flex-col justify-between items-start gap-10"
      >
        <div className="lg:w-[60%] w-full">
          <h1 className="text-3xl font-semibold">TravelPie</h1>
          <p className="mt-5">
            TravelPie is your ultimate travel companion, offering personalized
            itineraries, expert tips, and unforgettable experiences to make your
            journeys truly remarkable.
          </p>
          <div className="flex flex-col justify-between items-start gap-2 mt-5">
            <div className="flex justify-start items-center gap-2">
              <IoMail className="bg-orange-700 text-white text-3xl p-2 rounded-full" />
              <p>contact@travelpie.com</p>
            </div>
            <div className="flex justify-start items-center gap-2">
              <FaPhoneAlt className="bg-orange-700 text-white text-3xl p-2 rounded-full" />
              <p>+250 123 456 789</p>
            </div>
          </div>
        </div>
        <div className="lg:w-[30%] w-full flex flex-col justify-between items-start gap-5">
          <h1 className="text-2xl font-semibold">Quick Links</h1>
          <ul className="flex flex-col justify-between items-start gap-2 mt-5">
            <li>
              <a
                href="#"
                className="text-white font-bold cursor-pointer hover:text-orange-600"
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="#"
                className="text-white font-bold cursor-pointer hover:text-orange-600"
              >
                About Us
              </a>
            </li>
            <li>
              <a
                href="#"
                className="text-white font-bold cursor-pointer hover:text-orange-600"
              >
                Services
              </a>
            </li>
            <li>
              <a
                href="#"
                className="text-white font-bold cursor-pointer hover:text-orange-600"
              >
                Features
              </a>
            </li>
            <li>
              <a
                href="#"
                className="text-white font-bold cursor-pointer hover:text-orange-600"
              >
                Contact
              </a>
            </li>
          </ul>
        </div>
        <div className="lg:w-[30%] w-full flex flex-col justify-between items-start gap-5">
          <h1 className="text-2xl font-semibold">Travel Packages</h1>
          <ul className="flex flex-col justify-between items-start gap-2 mt-5">
            <li className="text-white font-semibold hover:text-orange-600">
              Tour Packages
            </li>
            <li className="text-white font-semibold hover:text-orange-600">
              Flight & Hotel Deals
            </li>
            <li className="text-white font-semibold hover:text-orange-600">
              Travel Insurance
            </li>
            <li className="text-white font-semibold hover:text-orange-600">
              Visa Assistance
            </li>
            <li className="text-white font-semibold hover:text-orange-600">
              Online Booking
            </li>
          </ul>
        </div>
        <div className="lg:w-[30%] w-full flex flex-col justify-between items-start gap-5">
          <h1 className="text-2xl font-semibold">Follow Us</h1>
          <div className="flex flex-col justify-between items-start gap-5 mt-5">
            <div className="flex justify-start items-center gap-2 hover:text-orange-600 cursor-pointer">
              <AiFillInstagram className="bg-orange-700 text-white text-3xl p-2 rounded-full cursor-pointer hover:bg-orange-600" />
              <p className="font-semibold">Instagram</p>
            </div>
            <div className="flex justify-start items-center gap-2 hover:text-orange-600 cursor-pointer">
              <FaFacebook className="bg-orange-700 text-white text-3xl p-2 rounded-full cursor-pointer hover:bg-orange-600" />
              <p className="font-semibold">Facebook</p>
            </div>
            <div className="flex justify-start items-center gap-2 hover:text-orange-600 cursor-pointer">
              <FaTwitter className="bg-orange-700 text-white text-3xl p-2 rounded-full cursor-pointer hover:bg-orange-600" />
              <p className="font-semibold">Twitter</p>
            </div>
            <div className="flex justify-start items-center gap-2 hover:text-orange-600 cursor-pointer">
              <FaLinkedin className="bg-orange-700 text-white text-3xl p-2 rounded-full cursor-pointer hover:bg-orange-600" />
              <p className="font-semibold">LinkedIn</p>
            </div>
          </div>
        </div>
      </div>

      <hr className="w-full border-gray-600" />

      {/* Bottom */}
      <div id="bottom" className="text-white text-center">
        <p>&copy; 2026 TravelPie. All rights reserved.</p>
      </div>
    </div>
  );
};
