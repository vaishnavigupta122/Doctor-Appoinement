import React from 'react';
import { assets } from "../assets/assets_frontend/assets";

const About = () => {
  return (
    <div>
      {/* Heading */}
      <div className="text-center text-2xl pt-10 text-gray-500">
        <p>
          ABOUT{" "}
          <span className="text-gray-700 font-medium">
            US
          </span>
        </p>
      </div>

      {/* About Section */}
      <div className="my-10 flex flex-col md:flex-row items-center gap-12">
        <img
          className="w-full max-w-[360px] mx-auto"
          src={assets.about_image}
          alt="About Prescripto"
        />

        <div className="flex flex-col justify-center gap-6 flex-1 text-sm leading-7 text-gray-600">
          <p>
            Welcome to Prescripto, your trusted healthcare companion. We are
            dedicated to making healthcare more accessible and convenient for
            everyone. Our platform connects patients with qualified healthcare
            professionals, making appointment booking simple and hassle-free.
          </p>

          <p>
            At Prescripto, we understand the importance of timely healthcare.
            That's why we focus on providing a seamless experience that helps
            patients find the right doctors and manage their appointments
            efficiently.
          </p>

          <b className="text-gray-800 text-base">
            Our Vision
          </b>

          <p>
            Our vision is to transform healthcare accessibility through
            technology. We aim to create a platform where patients can easily
            connect with trusted medical professionals and receive quality care
            without unnecessary delays or complications.
          </p>
        </div>
      </div>

      {/* Why Choose Us Heading */}
      <div className="text-xl my-8">
        <p className="text-gray-600">
          WHY{" "}
          <span className="text-gray-700 font-semibold">
            CHOOSE US
          </span>
        </p>
      </div>

      {/* Cards */}
      <div className="flex flex-col md:flex-row mb-20">
        <div className="flex-1 border px-8 md:px-10 py-8 sm:py-12 flex flex-col gap-5 text-[15px] hover:bg-[#5f6fff] hover:text-white transition-all duration-300 text-gray-600 cursor-pointer">
          <b>Efficiency:</b>
          <p>
            Streamlined appointment scheduling that fits into your busy
            lifestyle.
          </p>
        </div>

        <div className="flex-1 border px-8 md:px-10 py-8 sm:py-12 flex flex-col gap-5 text-[15px] hover:bg-[#5f6fff] hover:text-white transition-all duration-300 text-gray-600 cursor-pointer">
          <b>Convenience:</b>
          <p>
            Access to a network of trusted healthcare professionals in your
            area.
          </p>
        </div>

        <div className="flex-1 border px-8 md:px-10 py-8 sm:py-12 flex flex-col gap-5 text-[15px] hover:bg-[#5f6fff] hover:text-white transition-all duration-300 text-gray-600 cursor-pointer">
          <b>Personalization:</b>
          <p>
            Tailored recommendations and reminders to help you stay on top of
            your health.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;