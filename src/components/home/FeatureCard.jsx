import { useTranslation } from "react-i18next";

export default function FeatureCard({ icon, title, description, className }) {
  const { t } = useTranslation();

  return (
    <div className={` relative rounded-lg p-8
        bg-white dark:bg-slate-900
        border border-gray-200 dark:border-slate-800
        ${className} `}>
     
      <div className=" absolute -top-8 left-8 w-16 h-16
          bg-indigo-900 dark:bg-indigo-800
          rounded-full flex items-center justify-center ">
        <img src={icon} alt={t(title)} className="w-8 h-8" />
      </div>

    
      <h3 className="mt-10 text-xl font-bold text-slate-900 dark:text-white">
        {t(title)}
      </h3>

     
      <p className="mt-4 text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
        {t(description)}
      </p>
    </div>
  );
}
