import React from "react";
import MyNavbar from "@/Component/Navbar";
import "bootstrap/dist/css/bootstrap.min.css"; // Import Bootstrap CSS
import Footer from "@/Component/Footer";
import Foam from "@/Component/Foam";
import About from "@/Component/About";
import Reviews from "@/Component/Reviews";
import Expertise from "@/Component/Expertise";
import Email from "@/Component/Email";
import Onz from "@/Component/Onz";

export default function Home() {
  return (
    <div>
      <MyNavbar />
      <Email />
      <Onz />
      <Expertise />
      <Reviews />
      <About />
      <Foam />

      <div>
        <Footer />
      </div>
    </div>
  );
}
