import { Routes, Route } from "react-router";
import "./App.css";
import "@fontsource/poppins";
// components
import Homepage from "./pages/Homepage";
import ScrollToTop from "./components/ScrollToTop";
// pages
import About from "./pages/About";
import Contact from "./pages/Contact";
import Certification from "./pages/Certification";
import CustomCursor from "./components/ui/CustomCursor";
import TimelineDemo from "./components/ui/TimelineDemo";
import Pumpay from "./Details/Pumpay";
import Ekhostudios from "./Details/Ekhostudios";
import JetonLink from "./Details/Jeton";
import AiTeachaLink from "./Details/AiTeacha";
import ImoTalentHubLink from "./Details/ImoTalentHub";
import WebInfluencersLink from "./Details/WebInfluencers";
import EyeonImoLink from "./Details/EyeonImo";
import TechsomaLink from "./Details/Techsoma";
import Techsomame from "./Details/techsomame";
import Echo from "./Details/Echo";
import Positivus from "./Details/Positivus";
import Grocerly from "./Details/Grocerly";
import PumpnowCustomer from "./Details/PumpnowCustomer";
import PumpnowDriver from "./Details/PumpnowDriver";
import Spotify from "./Details/Spotify";
import NotFound from "./components/NotFound";
import ErrorBoundary from "./components/ErrorBoundary";
import MainLayout from "./layouts/MainLayout";
import SmoothScroll from "./components/SmoothScroll/page";

function App() {
  return (
    <>
      <SmoothScroll>
        <CustomCursor />
        <ScrollToTop />
      </SmoothScroll>

      <ErrorBoundary>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<Homepage />} />
            <Route path="/about" element={<About />} />
            <Route path="/projects" element={<TimelineDemo />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/certification" element={<Certification />} />
            <Route path="/pumpay" element={<Pumpay />} />
            <Route path="/ekhostudios" element={<Ekhostudios />} />
            <Route path="/jeton" element={<JetonLink />} />
            <Route path="/aiteacha" element={<AiTeachaLink />} />
            <Route path="/imotalenthub" element={<ImoTalentHubLink />} />
            <Route path="/webinfluencers" element={<WebInfluencersLink />} />
            <Route path="/eyonimo" element={<EyeonImoLink />} />
            <Route path="/techsoma" element={<TechsomaLink />} />
            <Route path="/techsomame" element={<Techsomame />} />
            <Route path="/echo" element={<Echo />} />
            <Route path="/positivus" element={<Positivus />} />
            <Route path="/grocerly" element={<Grocerly />} />
            <Route path="/pumpnow-customer" element={<PumpnowCustomer />} />
            <Route path="/pumpnow-driver" element={<PumpnowDriver />} />
            <Route path="/spotify-wrapped" element={<Spotify />} />
          </Route>

          <Route path="*" element={<NotFound />} />
        </Routes>
      </ErrorBoundary>
    </>
  );
}

export default App;
