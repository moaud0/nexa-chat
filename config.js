// NEXA Configuration

const NEXA_CONFIG = {
  appName: "NEXA",
  tagline: "تواصل بلا حدود",

  plans: {
    monthly: {
      price: 2,
      currency: "USD",
      duration: "month"
    },
    annual: {
      price: 20,
      currency: "USD",
      duration: "year"
    }
  },

  features: {
    textChat: true,
    voiceCalls: false,
    videoCalls: false,
    adminDashboard: false
  },

  language: "ar",
  direction: "rtl"
};

if (typeof window !== "undefined") {
  window.NEXA_CONFIG = NEXA_CONFIG;
}
