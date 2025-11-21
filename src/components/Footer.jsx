import React from "react";
import "./Footer.css";
import DataLogo from "../assets/tmdblogo.jpg";

const Footer = () => {
  return (
    <footer>
      <p>
        The creation of a 2nd year Multimedia Production student, Luna
        Siedlecki. Uses The Movie Database for their information, and thanks
        them for their open use to help students learn and grow their coding
        skills
      </p>
      <img class="Logo" src={DataLogo} alt="Database Logo" />
    </footer>
  );
};

export default Footer;
