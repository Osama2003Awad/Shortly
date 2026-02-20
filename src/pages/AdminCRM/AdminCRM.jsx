import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Area,
} from "recharts";
import { crmData } from "../../data/crmData";
import { useTranslation } from "react-i18next";

const chartData = [
  { month: "Jan", value1: 180, value2: 40 },
  { month: "Feb", value1: 190, value2: 30 },
  { month: "Mar", value1: 170, value2: 50 },
  { month: "Apr", value1: 160, value2: 40 },
  { month: "May", value1: 175, value2: 55 },
  { month: "Jun", value1: 165, value2: 40 },
  { month: "Jul", value1: 170, value2: 70 },
  { month: "Aug", value1: 205, value2: 100 },
  { month: "Sep", value1: 230, value2: 110 },
  { month: "Oct", value1: 210, value2: 120 },
  { month: "Nov", value1: 240, value2: 150 },
  { month: "Dec", value1: 235, value2: 140 },
];

export default function AdminCRM() {
  const { t } = useTranslation();

  return (
    <div className="p-4 md:p-8 space-y-8 bg-gray-100 dark:bg-[#020617] min-h-screen text-slate-900 dark:text-slate-100">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
        {crmData.kpis.map((kpi, i) => (
          <div
            key={i}
            className="bg-white dark:bg-slate-900 dark:border dark:border-slate-800 rounded-2xl p-5 shadow-sm flex justify-between items-center"
          >
            <div>
              <h3 className="text-xl md:text-2xl font-bold">{kpi.valueLabel}</h3>
              <p className="text-gray-500 dark:text-slate-400 text-sm mt-1">
                {kpi.title}
              </p>
            </div>

            <span
              className={`text-xs font-semibold px-3 py-1 rounded-full ${
                kpi.trend === "up"
                  ? "bg-green-100 text-green-600 dark:bg-green-500/20 dark:text-green-400"
                  : "bg-red-100 text-red-600 dark:bg-red-500/20 dark:text-red-400"
              }`}
            >
              {kpi.deltaLabel}
            </span>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 bg-white dark:bg-slate-900 dark:border dark:border-slate-800 rounded-2xl p-5 md:p-6 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
            <div>
              <h3 className="font-semibold text-lg">{t("crm.statistics")}</h3>
              <p className="text-gray-400 dark:text-slate-400 text-sm">
                {t("crm.target")}
              </p>
            </div>

            <div className="flex gap-2 text-sm">
              <button className="px-4 py-1 rounded bg-gray-100 dark:bg-slate-800">
                {t("crm.monthly")}
              </button>
              <button className="px-4 py-1 rounded hover:bg-gray-100 dark:hover:bg-slate-800">
                {t("crm.quarterly")}
              </button>
              <button className="px-4 py-1 rounded hover:bg-gray-100 dark:hover:bg-slate-800">
                {t("crm.annually")}
              </button>
            </div>
          </div>

          <div className="flex flex-wrap gap-8 mb-6">
            {crmData.statistics.cards.map((card, i) => (
              <div key={i}>
                <p className="text-xl md:text-2xl font-bold">{card.valueLabel}</p>
                <div className="flex items-center gap-2 text-sm mt-1">
                  <span className="text-gray-500 dark:text-slate-400">
                    {card.label}
                  </span>
                  <span
                    className={`font-semibold ${
                      card.trend === "up"
                        ? "text-green-600 dark:text-green-400"
                        : "text-red-600 dark:text-red-400"
                    }`}
                  >
                    {card.deltaLabel}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="h-48 md:h-56 rounded-xl overflow-hidden">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <XAxis dataKey="month" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip />

                <Area type="monotone" dataKey="value1" fill="#1e40af33"
                  stroke="none"/>

                <Line type="monotone" dataKey="value1" stroke="#4f46e5"
                  strokeWidth={2} dot={false} />

                <Line type="monotone" dataKey="value2" stroke="#93c5fd"
                  strokeWidth={2} dot={false}/>
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 dark:border dark:border-slate-800 rounded-2xl p-5 md:p-6 shadow-sm">
          <h3 className="font-semibold text-lg mb-1">{t("crm.estimatedRevenue")}</h3>
          <p className="text-gray-400 dark:text-slate-400 text-sm mb-6">
            {t("crm.target")}
          </p>

          <div className="flex justify-center mb-6">
            <div className="w-36 md:w-40 h-20 border-t-8 border-blue-500 rounded-t-full" />
          </div>

          <p className="text-center text-sm text-gray-500 dark:text-slate-400">
            {t("crm.juneGoals")}
          </p>
          <p className="text-center text-2xl md:text-3xl font-bold mb-6">$90</p>

          {crmData.estimatedRevenue.items.map((item, i) => (
            <div key={i} className="mb-4">
              <div className="flex justify-between text-sm mb-1">
                <span>{item.name}</span>
                <span>{item.amountLabel}</span>
              </div>
              <div className="h-2 bg-gray-200 dark:bg-slate-800 rounded-full">
                <div
                  className="h-2 bg-blue-500 rounded-full"
                  style={{ width: `${item.progress}%` }}/>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-slate-900 dark:border dark:border-slate-800 rounded-2xl p-5 md:p-6 shadow-sm flex flex-col md:flex-row gap-8">
          <div className="flex items-center justify-center">
            <div className="relative w-40 h-40 md:w-48 md:h-48 rounded-full border-[18px] border-blue-500 border-r-blue-300 border-b-blue-200">
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <h1 className="text-xl font-bold">{t("crm.total")}</h1>
                <p className="text-gray-500 dark:text-slate-300 text-xl md:text-2xl font-bold">
                  2450
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-center gap-4">
            {crmData.salesCategory.items.map((item, i) => (
              <div key={i} className="flex items-center gap-3 text-sm">
                <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
                <div>
                  <p className="font-medium">{item.name}</p>
                  <p className="text-gray-400 dark:text-slate-400">
                    {item.percent}% · {item.products.toLocaleString()}{" "}
                    {t("crm.products")}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 dark:border dark:border-slate-800 rounded-2xl p-5 md:p-6 shadow-sm">
          <h3 className="font-semibold text-lg mb-6">{t("crm.upcoming")}</h3>

          {crmData.upcomingSchedule.items.map((item, i) => (
            <div key={i}
              className="flex items-start gap-4 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-slate-800 transition">
              <input type="checkbox" className="mt-1" />

              <div className="text-sm min-w-[90px]">
                <p className="text-gray-500 dark:text-slate-400">{item.dateLabel}</p>
                <p className="font-semibold">{item.timeLabel}</p>
              </div>

              <div>
                <p className="font-medium">{item.title}</p>
                <p className="text-gray-400 dark:text-slate-400 text-sm">
                  {item.subtitle} {item.extraLabel}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="hidden md:block bg-white dark:bg-slate-900 dark:border dark:border-slate-800 rounded-2xl p-5 md:p-6 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
          <h3 className="font-semibold text-lg">{t("crm.recentOrders")}</h3>
          <div className="flex gap-3">
            <input
              placeholder={t("crm.search")}
              className="border rounded-lg px-4 py-2 text-sm outline-none
                         bg-white dark:bg-slate-800
                         text-slate-900 dark:text-slate-100
                         border-gray-300 dark:border-slate-700"/>
            <button className="border rounded-lg px-4 py-2 text-sm font-medium
                               border-gray-300 dark:border-slate-700
                               hover:bg-gray-100 dark:hover:bg-slate-800">
              {t("crm.filter")}
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-[900px] w-full text-sm">
            <thead>
              <tr className="text-gray-400 dark:text-slate-400 border-b border-gray-200 dark:border-slate-800">
                <th className="py-3 px-2">
                  <input type="checkbox" />
                </th>
                {crmData.recentOrders.headers.map((h, i) => (
                  <th key={i} className="text-left py-3 px-2">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {crmData.recentOrders.rows.map((row, i) => (
                <tr
                  key={i}
                  className="border-b border-gray-200 dark:border-slate-800 last:border-none hover:bg-gray-50 dark:hover:bg-slate-800">
                  <td className="py-3 px-2">
                    <input type="checkbox" />
                  </td>
                  <td className="py-3 px-2 font-medium">{row.dealId}</td>
                  <td className="py-3 px-2">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-blue-100 dark:bg-blue-500/20 flex items-center justify-center font-bold text-blue-600 dark:text-blue-300">
                        {row.customer.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </div>
                      <div>
                        <p className="font-medium">{row.customer.name}</p>
                        <p className="text-gray-400 dark:text-slate-400 text-xs">
                          {row.customer.email}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-2">{row.productService}</td>
                  <td className="py-3 px-2">{row.dealValueLabel}</td>
                  <td className="py-3 px-2">{row.closeDate}</td>
                  <td className="py-3 px-2">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        row.status === "Complete"
                          ? "bg-green-100 text-green-600 dark:bg-green-500/20 dark:text-green-400"
                          : "bg-yellow-100 text-yellow-600 dark:bg-yellow-500/20 dark:text-yellow-300"
                      }`}>
                      {row.status}
                    </span>
                  </td>
                  <td className="py-3 px-2 text-gray-400 dark:text-slate-400 cursor-pointer">
                    🗑
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
