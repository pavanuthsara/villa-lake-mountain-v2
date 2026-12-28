import { Routes, Route } from "react-router-dom";
// page imports
import SiteUnderMaintainance from "./pages/SiteUnderMaintainance";
import HomePage from "./pages/HomePage";
import NotFound from "./pages/NotFound";
import VillaPage from "./pages/villaPages/VillaPage";
import { villas } from "./data/villas";
// utility imports
import ScrollToTop from "./components/ScrollToTop";

function App() {
  return (
    <>
      <a
        href="#main"
        className="btn btn-primary fixed left-4 top-3 z-50 -translate-y-24 focus:translate-y-0"
      >
        Skip to content
      </a>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        {villas.map((villa) => (
          // Keyed so the form, gallery and entrance restart on each villa
          <Route key={villa.slug} path={villa.route} element={<VillaPage key={villa.slug} villa={villa} />} />
        ))}
        <Route path="/maintenance" element={<SiteUnderMaintainance />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;
