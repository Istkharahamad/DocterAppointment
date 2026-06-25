import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import Home from "./Pages/Home/Home";
import Docter from "./Pages/Docter/Docter";
import Login from "./Pages/Login/Login";
import About from "./Pages/About/About";
import Contact from "./Pages/Contacts/Contact";
import MyProfile from "./Pages/myprofile/MyProfile";
import MuAppointment from "./Pages/MyAppointment/MuAppointment";
import Appointment from "./Pages/Appointment/Appointment";
import Navbar from "./Components/Navbar/Navbar";
import Footer from "./Components/FOoter/Footer";

function App() {
  return (
    <BrowserRouter>
      <div className="mx-4 sm:mx-[10%]">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/doctor" element={<Docter />} />
          <Route path="/speciality" element={<Docter />} />
          <Route path="/doctor/:speciality" element={<Docter />} />
          <Route path="/login" element={<Login />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/myprofile" element={<MyProfile />} />
          <Route path="/myappointment" element={<MuAppointment />} />
          <Route path="/appointment/:docId" element={<Appointment />} />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
