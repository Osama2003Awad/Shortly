import illustration from "../../assets/images/illustration-working.svg";
import { useTranslation } from "react-i18next";

export default function Hero() {
  const { t } = useTranslation();

  return (
    <section className=" w-full bg-white dark:bg-[#020617]
        border-b border-gray-200 dark:border-slate-800" >
      <div className=" max-w-7xl mx-auto px-6
          pt-6 pb-28 lg:pb-24
          text-slate-900 dark:text-slate-100 ">
        <div className="flex flex-col-reverse lg:grid lg:grid-cols-2 lg:items-center gap-12">
         
          <div className="text-center lg:text-left">
            <h1 className=" text-4xl lg:text-6xl font-extrabold leading-tight
                text-slate-900 dark:text-white" >
              {t("hero.title")}
            </h1>

            <p className=" mt-5 text-lg max-w-md mx-auto lg:mx-0
                text-slate-500 dark:text-slate-400" >
              {t("hero.description")}
            </p>

            <button className=" mt-8 px-10 py-3 rounded-full font-semibold
                bg-cyan-500 hover:bg-cyan-400
                dark:bg-cyan-500 dark:hover:bg-cyan-400
                text-white transition">
              {t("hero.cta")}
            </button>
          </div>

          
          <div className="flex justify-center lg:justify-end">
            <img src={illustration} alt={t("hero.imageAlt")}
              className="w-full max-w-md lg:max-w-none dark:opacity-90"/>
          </div>
        </div>
      </div>
    </section>
  );
}
