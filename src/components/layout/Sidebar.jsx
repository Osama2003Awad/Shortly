import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../auth/AuthContext";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChartLine, faCartShopping, faStore, faMoneyBillTransfer, faChartPie, faBullhorn,
  faTruck, faUpload, faBox,} from "@fortawesome/free-solid-svg-icons";
import { useTranslation } from "react-i18next";

export default function Sidebar({ isOpen, onCloseSidebar, onPricingClick }) {
  const navigate = useNavigate();
  const { role, logout } = useAuth();
  const { t, i18n } = useTranslation();

  const isRTL = i18n.language === "ar";

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 px-3 py-2 rounded-lg transition
     ${
       isActive
         ? "bg-cyan-100 dark:bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 font-semibold"
         : "text-gray-600 dark:text-slate-400 hover:bg-gray-100 dark:hover:bg-slate-800 hover:text-black dark:hover:text-white"
     }`;

  const closeOnMobile = () => {
    if (window.innerWidth < 768) {
      onCloseSidebar();
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
    closeOnMobile();
  };

  const handlePricingClick = () => {
    if (onPricingClick) {
      onPricingClick();
    }

    setTimeout(() => {
      navigate("/pricing");
      closeOnMobile();
    }, 0);
  };

  return (
    <aside
      className={`fixed top-0 z-50 md:z-40 h-screen w-full md:w-64
        bg-white dark:bg-[#020617] border-r border-gray-200 dark:border-slate-800
        shadow-lg pt-16 transform transition-transform duration-500
        ease-[cubic-bezier(0.22,1,0.36,1)]
        ${
          isRTL
            ? isOpen
              ? "right-0 translate-x-0"
              : "right-0 translate-x-full"
            : isOpen
              ? "left-0 translate-x-0"
              : "left-0 -translate-x-full"
        }`}>
      <div className="h-full flex flex-col bg-white dark:bg-[#020617]">
        <nav className="flex flex-col flex-1 px-4 py-6 space-y-1 overflow-y-auto bg-white dark:bg-[#020617]">
          <NavLink to="/dashboard" className={linkClass} onClick={closeOnMobile}>
            <FontAwesomeIcon icon={faChartLine} />
            <span>{t("nav.dashboard")}</span>
          </NavLink>

          <NavLink to="/home" className={linkClass} onClick={closeOnMobile}>
            <FontAwesomeIcon icon={faCartShopping} />
            <span>{t("nav.features")}</span>
          </NavLink>

          <button onClick={handlePricingClick}
            className="flex items-center gap-3 px-3 py-2 rounded-lg transition
              text-gray-600 dark:text-slate-400 hover:bg-gray-100 dark:hover:bg-slate-800
              hover:text-black dark:hover:text-white">
            <FontAwesomeIcon icon={faStore} />
            <span>{t("nav.pricing")}</span>
          </button>

          <NavLink to="/posts" className={linkClass} onClick={closeOnMobile}>
            <FontAwesomeIcon icon={faMoneyBillTransfer} />
            <span>{t("nav.posts")}</span>
          </NavLink>

          
         

          <NavLink to="/home" className={linkClass} onClick={closeOnMobile}>
            <FontAwesomeIcon icon={faChartPie} />
            <span>{t("nav.resources")}</span>
          </NavLink>

          {role === "Admin" && (
            <NavLink to="/users" className={linkClass} onClick={closeOnMobile}>
              <FontAwesomeIcon icon={faBullhorn} />
              <span>{t("nav.users")}</span>
            </NavLink>
          )}

          {role === "Admin" && (
            <NavLink
              to="/admin/crm"
              className={linkClass}
              onClick={closeOnMobile}>
              <FontAwesomeIcon icon={faTruck} />
              <span>{t("nav.crm")}</span>
            </NavLink>
          )}

          <NavLink to="/upload" className={linkClass} onClick={closeOnMobile}>
            <FontAwesomeIcon icon={faUpload} />
            <span>Upload File</span>
          </NavLink>

           <NavLink to="/product" className={linkClass} onClick={closeOnMobile}>
            <FontAwesomeIcon icon={faBox} />
            <span>Product</span>
          </NavLink>

          <div className="mt-auto px-2 pb-6">
            <button
              onClick={handleLogout}
              className="w-full py-2 rounded-lg text-sm font-medium
                bg-red-500 hover:bg-red-600 dark:bg-red-500/90 dark:hover:bg-red-500
                text-white transition"
            >
              {t("nav.logout")}
            </button>
          </div>
        </nav>
      </div>
    </aside>
  );
}
