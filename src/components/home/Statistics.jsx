import brandIcon from "../../assets/icons/icon-brand-recognition.svg";
import recordsIcon from "../../assets/icons/icon-detailed-records.svg";
import customizableIcon from "../../assets/icons/icon-fully-customizable.svg";
import { useTranslation } from "react-i18next";

export default function Statistics() {
  const { t } = useTranslation();

  return (
    <section className=" bg-gray-100 dark:bg-[#020617] pt-35 pb-25 -mt-30">
      <div className="max-w-7xl mx-auto px-6 text-center">

        <h2 className="text-4xl font-extrabold text-gray-900 dark:text-white">
          {t("statistics.title")}
        </h2>

        <p className="mt-4 max-w-xl mx-auto text-gray-500 dark:text-slate-400">
          {t("statistics.description")}
        </p>

        <div className="relative mt-28 flex flex-col gap-24 lg:flex-row lg:items-start text-center">

          <div className="absolute left-1/2 top-0 h-full w-2 bg-cyan-400 -translate-x-1/2 lg:hidden z-0" />
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-2 bg-cyan-400 -translate-y-1/2 z-0" />

          
          <div className="relative bg-white dark:bg-slate-800 rounded-lg p-8 shadow z-10 flex-1">
            <div className="absolute -top-10 left-8 bg-[#3b3054] w-20 h-20 rounded-full flex items-center justify-center">
              <img src={brandIcon} alt={t("features.brand.title")} className="w-10 h-10" />
            </div>

            <h3 className="mt-14 text-xl font-bold text-gray-900 dark:text-white">
              {t("features.brand.title")}
            </h3>

            <p className="mt-4 text-gray-500 dark:text-slate-300">
              {t("features.brand.desc")}
            </p>
          </div>

          
          <div className="relative bg-white dark:bg-slate-800 rounded-lg p-8 shadow z-10 flex-1 lg:mt-12">
            <div className="absolute -top-10 left-8 bg-[#3b3054] w-20 h-20 rounded-full flex items-center justify-center">
              <img src={recordsIcon} alt={t("features.records.title")} className="w-10 h-10" />
            </div>

            <h3 className="mt-14 text-xl font-bold text-gray-900 dark:text-white">
              {t("features.records.title")}
            </h3>

            <p className="mt-4 text-gray-500 dark:text-slate-300">
              {t("features.records.desc")}
            </p>
          </div>

          
          <div className="relative bg-white dark:bg-slate-800 rounded-lg p-8 shadow z-10 flex-1 lg:mt-24">
            <div className="absolute -top-10 left-8 bg-[#3b3054] w-20 h-20 rounded-full flex items-center justify-center">
              <img src={customizableIcon} alt={t("features.customizable.title")} className="w-10 h-10" />
            </div>

            <h3 className="mt-14 text-xl font-bold text-gray-900 dark:text-white">
              {t("features.customizable.title")}
            </h3>

            <p className="mt-4 text-gray-500 dark:text-slate-300">
              {t("features.customizable.desc")}
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
