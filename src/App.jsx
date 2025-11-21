import { Route, Routes } from "react-router-dom";
import "./App.css";
import Candies from "./Candies.jsx";
import CandyCard from "./components/CandyCard.jsx";
import CandyList from "./components/CandyList.jsx";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./components/Home.jsx";
import PopularList from "./components/PopularList.jsx";
import UpcomingList from "./components/UpcomingList.jsx";

function App() {
  // const name = "Your Mom";

  return (
    <>
      <header>
        <h1> All-Time Movies! </h1>
        <p>
          Your favourite movies, new and old, popular and indie, all in one
          place!
        </p>
      </header>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/candy" element={<CandyList />} />
          <Route path="/popular" element={<PopularList />} />
          <Route path="/upcoming" element={<UpcomingList />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default App;
