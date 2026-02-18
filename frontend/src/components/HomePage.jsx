import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar.jsx"
function HomePage() {
  const navigate = useNavigate();

  return (
    <>
   <Navbar/>
    <div
      className="min-h-screen flex flex-col items-center justify-center 
                 bg-gradient-to-br from-stone-100 via-rose-50 to-green-100 
                 px-4 text-center"
    >
      {/* Title */}
      <h1 className="text-5xl md:text-6xl font-extrabold text-green-900 mb-6">
        Recipe Maker
      </h1>

      {/* Subtitle */}
      <p className="max-w-2xl text-green-800 text-lg md:text-xl mb-10">
        Create delicious recipes from the ingredients you already have.
        Smart cooking with less waste.
      </p>

      {/* CTA Button */}
      <button
        onClick={() => navigate("/generate")}
        className="px-10 py-4 
                   bg-orange-400 hover:bg-orange-500 
                   text-white text-lg font-semibold 
                   rounded-full transition-all duration-300 
                   shadow-md hover:shadow-xl hover:scale-105"
      >
        Generate Recipe 🍽️
      </button>

      {/* Soft divider */}
      <div className="mt-12">
        <span className="block h-1 w-24 bg-rose-300 rounded-full mx-auto"></span>
      </div>
    </div>
    </>
  );
}

export default HomePage;
