import { Suspense, useState } from "react";
import "./App.css";

import Available from "./components/Available/Available";
import Navber from "./components/Navber/Navber";
import { ToastContainer } from "react-toastify";
import Hero from "./components/Hero/Hero";
import Email from "./components/Email/Email";
import Footer from "./components/Footer/Footer";



const fachPlayer=async() =>{
  const res =await fetch('/player.json')
  return res.json()

}

function App() {
  const PlayerPromos=fachPlayer()
  const [coine, setCoine] = useState(60000000);




  return (
    <>
      <Navber coine={coine}></Navber>
      <Hero></Hero>

      <Suspense
        fallback={
          <h1 className="flex justify-center items-center mt-59">
            <span className="loading loading-spinner loading-xl"></span>
          </h1>
        }
      >
        <Available
          PlayerPromos={PlayerPromos}
          coine={coine}
          setCoine={setCoine}
        ></Available>
      </Suspense>
 <ToastContainer />

 <Email></Email>
 <Footer></Footer>
    </>
  );
}

export default App;
