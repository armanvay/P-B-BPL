import React from 'react';
import bg from "../../assets/bg-shadow.png";
import logo from "../../assets/banner-main.png"

const Hero = () => {
    return (
      <div className="max-w-7xl mx-auto px-4 my-15 ">
        <div
          className="bg-cover bg-black bg-center rounded-2xl h-114 flex items-center justify-center"
          style={{ backgroundImage: `url(${bg})` }}
        >
          <img src={logo} alt="" />
        </div>
      </div>
    );
};

export default Hero;