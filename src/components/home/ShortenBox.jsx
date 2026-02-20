import { useTranslation } from "react-i18next";

export default function ShortenBox({ pricingLinks }) {
  const { t } = useTranslation();

  return (
    <section className=" py-16 relative z-20 -mb-20
        bg-gray-100 dark:bg-[#020617] ">
      <div className="max-w-7xl mx-auto px-6">

       
        <div className="bg-[#3b3054] rounded-lg px-10 py-8 mb-10">
          <div className="flex flex-col md:flex-row gap-6">
            <div className="flex-1 bg-white rounded-md px-4 py-3">
              <input className="w-full outline-none"
                placeholder={t("shorten.placeholder")}/>
            </div>

            <button className="bg-cyan-400 hover:bg-cyan-300 text-white px-8 py-3 rounded-md font-bold">
              {t("shorten.button")}
            </button>
          </div>
        </div>

        
        {pricingLinks.length > 0 && (
          <div className="max-w-4xl mx-auto space-y-4">
            {pricingLinks.map((link, i) => (
              <div
                key={i} className=" bg-white rounded-md px-6 py-4
                  flex flex-col md:flex-row md:items-center md:justify-between gap-4
                  shadow-sm ">
                <p className="text-gray-700 break-all">
                  {link}
                </p>

                <div className="flex items-center gap-4">
                  <span className="text-cyan-500 font-semibold break-all">
                    {link}
                  </span>

                  <button onClick={() => navigator.clipboard.writeText(link)}
                    className="bg-cyan-400 hover:bg-cyan-300 text-white px-6 py-2 rounded-md font-bold">
                    {t("shorten.copy")}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
}
