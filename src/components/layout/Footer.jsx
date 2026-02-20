import facebook from "../../assets/icons/icon-facebook.svg";
import twitter from "../../assets/icons/icon-twitter.svg";
import pinterest from "../../assets/icons/icon-pinterest.svg";
import instagram from "../../assets/icons/icon-instagram.svg";
import { useTranslation } from "react-i18next";

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer
      className="
        bg-[#f8fafc] dark:bg-[#020617]
        text-slate-800 dark:text-slate-200
        border-t border-gray-200 dark:border-slate-800
        py-16
      "
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid gap-12 md:grid-cols-5 text-center md:text-left">

          
          <div className="flex justify-center md:justify-start">
            <span className="text-3xl font-extrabold tracking-tight
                             text-slate-900 dark:text-white">
              Shortly
            </span>
          </div>

          
          <div>
            <h4 className="font-bold mb-4 text-slate-900 dark:text-white">
              {t("footer.features.title")}
            </h4>
            <ul className="space-y-2 text-slate-500 dark:text-slate-400">
              <li className="cursor-pointer hover:text-cyan-500 transition">
                {t("footer.features.linkShortening")}
              </li>
              <li className="cursor-pointer hover:text-cyan-500 transition">
                {t("footer.features.brandedLinks")}
              </li>
              <li className="cursor-pointer hover:text-cyan-500 transition">
                {t("footer.features.analytics")}
              </li>
            </ul>
          </div>

       
          <div>
            <h4 className="font-bold mb-4 text-slate-900 dark:text-white">
              {t("footer.resources.title")}
            </h4>
            <ul className="space-y-2 text-slate-500 dark:text-slate-400">
              <li className="cursor-pointer hover:text-cyan-500 transition">
                {t("footer.resources.blog")}
              </li>
              <li className="cursor-pointer hover:text-cyan-500 transition">
                {t("footer.resources.developers")}
              </li>
              <li className="cursor-pointer hover:text-cyan-500 transition">
                {t("footer.resources.support")}
              </li>
            </ul>
          </div>

         
          <div>
            <h4 className="font-bold mb-4 text-slate-900 dark:text-white">
              {t("footer.company.title")}
            </h4>
            <ul className="space-y-2 text-slate-500 dark:text-slate-400">
              <li className="cursor-pointer hover:text-cyan-500 transition">
                {t("footer.company.about")}
              </li>
              <li className="cursor-pointer hover:text-cyan-500 transition">
                {t("footer.company.team")}
              </li>
              <li className="cursor-pointer hover:text-cyan-500 transition">
                {t("footer.company.careers")}
              </li>
              <li className="cursor-pointer hover:text-cyan-500 transition">
                {t("footer.company.contact")}
              </li>
            </ul>
          </div>

          
          <div className="flex justify-center md:justify-end gap-5">
            <img
              src={facebook}
              alt={t("footer.social.facebook")}
              className="w-5 h-5 cursor-pointer opacity-70
                         hover:opacity-100 transition"
            />
            <img
              src={twitter}
              alt={t("footer.social.twitter")}
              className="w-5 h-5 cursor-pointer opacity-70
                         hover:opacity-100 transition"
            />
            <img
              src={pinterest}
              alt={t("footer.social.pinterest")}
              className="w-5 h-5 cursor-pointer opacity-70
                         hover:opacity-100 transition"
            />
            <img
              src={instagram}
              alt={t("footer.social.instagram")}
              className="w-5 h-5 cursor-pointer opacity-70
                         hover:opacity-100 transition"
            />
          </div>

        </div>
      </div>
    </footer>
  );
}
