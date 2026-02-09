import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import "./App.css";
import backgroundImage from "../src/assets/images/image.png";

const App = () => {
  const backgroundStyle = {
    backgroundImage: `url(${backgroundImage})`,
    backgroundSize: "cover",
    backgroundRepeat: "no-repeat",
    backgroundPosition: "center",
  };

  return (
    <div style={backgroundStyle} className="min-h-screen px-28 py-5">
      <Navbar />
      <Hero />
    </div>
  );
};

export default App;
