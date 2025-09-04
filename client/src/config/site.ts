export const siteConfig = {
  name: "SheCalculator",
  description: "Smart calculators for women's health, lifestyle, and finances",
  url: "https://shecalculator.com",
  logo: "/logo.png",
  social: {
    twitter: "@shecalculator",
    facebook: "shecalculator", 
    instagram: "shecalculator"
  },
  adsense: {
    client: "ca-pub-xxxxxxxxxx",
    enabled: false
  },
  analytics: {
    googleAnalytics: process.env.VITE_GA_MEASUREMENT_ID || "",
    enabled: true
  }
};
