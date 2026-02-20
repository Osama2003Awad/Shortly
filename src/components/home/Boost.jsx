import { useTranslation } from "react-i18next";

export default function Boost() {
  const { t } = useTranslation();

  return (
    <section className=" relative text-center py-24 overflow-hidden
        bg-[#3b3054] dark:bg-[#020617]"
      style={{ backgroundImage: "url(/bg-boost-desktop.svg)",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
        backgroundSize: "cover",
      }}>
      <h2 className="text-3xl lg:text-4xl font-extrabold text-white">
        {t("boost.title")}
      </h2>

      <button
        className=" mt-8 px-10 py-4 rounded-full font-bold
          bg-cyan-400 hover:bg-cyan-300
          dark:bg-cyan-500 dark:hover:bg-cyan-400
          text-white transition">
        {t("boost.cta")}
      </button>
    </section>
  );
}
