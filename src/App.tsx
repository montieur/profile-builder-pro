import { Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Privacy from "./pages/Privacy";
import NotFound from "./pages/NotFound";
import CookieConsent from "./components/CookieConsent";
import { useContactTracking } from "@/lib/analytics";

/** O roteador fica em main.tsx (navegador) e em entry-server.tsx (pré-render). */
const App = () => {
  useContactTracking();

  return (
    <>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/privacidade" element={<Privacy />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <CookieConsent />
    </>
  );
};

export default App;
