import Navbar from "./components/Navbar";
import { Routes, Route } from "react-router-dom";
import Home from "./route/home";
import About from "./route/about";
import Shop from "./route/shop";
import Contact from "./route/contacts";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/contacts" element={<Contact />} />
      </Routes>
    </>
  );
}

export default App;
