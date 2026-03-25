import React from 'react';
import logo from "../../assets/logo.png";
import doler from "../../assets/DoubleDollar.png";

const Navber = ({ coine }) => {
  return (
    <div className="navbar max-w-250 mx-auto bg-base-100 sticky top-0 z-10 shadow-sm mt-7">
      <div className="flex-1">
        <img className="w-15 h-15" src={logo} alt="" />
      </div>
      <div className="flex items-center border p-2 rounded-2xl">
        <span className="mr-1 font-bold">{coine}</span>
        <span className="mr-1 font-bold">Coin </span>
        <img src={doler} alt="" />
      </div>
    </div>
  );
};

export default Navber;