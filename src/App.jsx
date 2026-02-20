import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Navbar from "./components/layout/Navbar";
import Sidebar from "./components/layout/Sidebar";
import AppRoutes from "./routes/AppRoutes";
import Loader from "./components/common/Loader";
import { setLoaderListener } from "./services/loader";

export default function App() {
  const [pricingLinks, setPricingLinks] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [hasVisited, setHasVisited] = useState(false);
  const location = useLocation();
  const isLoginPage = location.pathname === "/login";
  const { i18n } = useTranslation();
  const isRTL = i18n.language === "ar";

  useEffect(() => {
    setLoaderListener(setIsLoading);
  }, []);


  useEffect(() => {
    if (!hasVisited) {
      setHasVisited(true);
    }
  }, [hasVisited]);

  const addPricingLink = () => {
    setPricingLinks((prev) => [
      ...prev,
      "https://example.com/" + (prev.length + 1),
    ]);
  };

  const toggleSidebar = () => {
    setIsSidebarOpen((prev) => !prev);
  };

  return (
    <>
      {isLoading && <Loader />}

     
      {!isLoginPage && (
        <Navbar
          onPricingClick={addPricingLink}
          onToggleSidebar={toggleSidebar}
        />
      )}

      <div className="relative min-h-screen bg-gray-100 dark:bg-[#020617] overflow-x-hidden">
        
        {!isLoginPage && (
          <Sidebar
            isOpen={isSidebarOpen}
            onCloseSidebar={() => setIsSidebarOpen(false)}
            onPricingClick={addPricingLink}
          />
        )}

     
        <main
          className={`
            pt-20 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]
            ${
              isSidebarOpen
                ? isRTL
                  ? "md:mr-64"
                  : "md:ml-64"
                : ""
            }
          `}>
          <AppRoutes pricingLinks={pricingLinks} />
        </main>
      </div>
    </>
  );
}