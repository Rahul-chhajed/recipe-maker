import HomePage from "./components/HomePage.jsx";
import RecipeInput from "./components/RecepieInput.jsx";
import RecipeDisplay from "./components/RecipeDisplay.jsx";
import Login from "./Authentication/Login.jsx";
import Signup from "./Authentication/Signup.jsx";
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/generate" element={<RecipeInput />} />
        <Route path="/generated-recipe" element={<RecipeDisplay />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

