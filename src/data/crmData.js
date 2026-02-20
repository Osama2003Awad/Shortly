export const crmData = {
  kpis: [
    {
      title: "Active Deal",
      valueLabel: "$120,369",
      deltaLabel: "+20% From last month",
      trend: "up",
    },
    {
      title: "Revenue Total",
      valueLabel: "$234,210",
      deltaLabel: "+9.0% From last month",
      trend: "up",
    },
    {
      title: "Closed Deals",
      valueLabel: "874",
      deltaLabel: "-4.5% From last month",
      trend: "down",
    },
  ],

  statistics: {
    title: "Statistics",
    subtitle: "Target you’ve set for each month",
    cards: [
      {
        label: "Avg. Yearly Profit",
        valueLabel: "$212,142.12",
        deltaLabel: "+23.2%",
        trend: "up",
      },
      {
        label: "Avg. Yearly Profit",
        valueLabel: "$30,321.23",
        deltaLabel: "-12.3%",
        trend: "down",
      },
    ],
  },

  estimatedRevenue: {
    title: "Estimated Revenue",
    items: [
      { name: "Marketing", amountLabel: "$30,569.00", progress: 85 },
      { name: "Sales", amountLabel: "$20,486.00", progress: 55 },
    ],
  },

  salesCategory: {
    title: "Sales Category",
    items: [
      { name: "Affiliate Program", percent: 48, products: 2040 },
      { name: "Direct Buy", percent: 33, products: 1402 },
      { name: "Adsense", percent: 19, products: 510 },
    ],
  },

  upcomingSchedule: {
    title: "Upcoming Schedule",
    items: [
      {
        dateLabel: "Wed, 11 jan",
        timeLabel: "09:20 AM",
        title: "Business Analytics Press",
        subtitle: "Exploring the Future of Data-Driven",
        extraLabel: "+6 more",
      },
      {
        dateLabel: "Fri, 15 feb",
        timeLabel: "10:35 AM",
        title: "Business Sprint",
        subtitle: "Techniques from Business Sprint",
        extraLabel: "+2 more",
      },
      {
        dateLabel: "Thu, 18 mar",
        timeLabel: "1:15 AM",
        title: "Customer Review Meeting",
        subtitle: "Insights from the Customer Review Meeting",
        extraLabel: "+8 more",
      },
    ],
  },

  recentOrders: {
    title: "Recent Orders",
    headers: [
      "Deal ID",
      "Customer",
      "Product/Service",
      "Deal Value",
      "Close Date",
      "Status",
      "Action",
    ],
    rows: [
      {
        dealId: "DE124321",
        customer: {
          name: "John Doe",
          email: "john@example.com",
        },
        productService: "Software License",
        dealValueLabel: "$18,50.34",
        closeDate: "2024-06-15",
        status: "Complete",
      },
    ],
  },
};
