import { Home } from "./faculty/Home";
import { Home as RepHome } from "./representative/Home";
import { Booking } from "./representative/Booking";
import { Route, Routes } from "react-router-dom";
import RoleSelection from "./RoleSelection";
import Login from "./Login";
import Hero from "./Hero";
import { HeroAlt } from "./HeroAlt";

function App() {
  return (
    <Routes>
      <Route path="/" element={<HeroAlt />} />
      <Route path="/login/" element={<RoleSelection />} />
      <Route path="/login/:role" element={<Login />} />
      <Route path="/faculty/home" element={<Home />} />
      <Route path="/rep/home" element={<RepHome />} />
      <Route path="/rep/bookings/:repId/:classId" element={<Booking />} />
    </Routes>
  );
}

export default App;
