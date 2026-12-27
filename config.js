/* ==========================================================
   EDITE AQUI: telefone, horários, preços e endereço.
   Troque só o que está entre aspas e salve o arquivo.
   ========================================================== */
window.SITE = {

  /* ---------- 1. TELEFONE E CONTATO ---------- */
  whatsapp: "17407075493",            // só números, com o 1 dos EUA na frente
  useWhatsApp: false,                 // true só quando a academia confirmar que o número tem WhatsApp; com false, os botões abrem SMS
  phoneDisplay: "(740) 707-5493",     // como aparece escrito no site
  instagram: "oneacademyjackson",     // sem o @
  trialMessage: "Hi! I'd like to book my free trial class at One Academy Jackson.",

  /* ---------- 2. ENDEREÇO (botão Get Directions) ---------- */
  address: "731 E Main St, Jackson, OH 45640",                      // aparece no site
  mapsDestination: "ONE Academy Jackson, 731 E Main St, Jackson, OH 45640",  // busca no Google Maps

  /* ---------- 3. HORÁRIOS (exemplos) ----------
     Cada linha: ["hora", "modalidade", "nível"]
     Para tirar uma aula, apague a linha. Para criar, copie uma linha. */
  scheduleNote: "Sample times for this demo. Message us to confirm before you come in.",
  schedule: {
    Monday: [
      ["5:00 PM", "Kids Jiu-Jitsu", "Ages 6 to 12"],
      ["6:00 PM", "Brazilian Jiu-Jitsu", "Beginner friendly"],
      ["7:15 PM", "Muay Thai", "All levels"]
    ],
    Tuesday: [
      ["6:00 PM", "Muay Thai", "Beginner friendly"],
      ["7:15 PM", "MMA", "All levels"]
    ],
    Wednesday: [
      ["5:00 PM", "Kids Jiu-Jitsu", "Ages 6 to 12"],
      ["6:00 PM", "Brazilian Jiu-Jitsu", "Beginner friendly"],
      ["7:15 PM", "Muay Thai", "All levels"]
    ],
    Thursday: [
      ["6:00 PM", "Muay Thai", "Beginner friendly"],
      ["7:15 PM", "MMA", "All levels"]
    ],
    Friday: [
      ["6:00 PM", "Brazilian Jiu-Jitsu", "All levels"]
    ],
    Saturday: [
      ["10:00 AM", "Open mat", "All levels"]
    ]
  },

  /* ---------- 4. PLANOS E PREÇOS (exemplos) ----------
     highlight: true  =  plano em destaque */
  plansNote: "Sample prices for this demo. The free trial class is a sample offer until the gym confirms it.",
  plans: [
    {
      name: "Two a week",
      price: "$89",
      period: "per month",
      summary: "A steady start in the style you like most.",
      features: ["2 classes per week", "Choose one discipline", "Month to month"]
    },
    {
      name: "Unlimited",
      price: "$129",
      period: "per month",
      summary: "Every class on the schedule, as often as you want.",
      features: ["Unlimited classes", "Jiu-Jitsu, Muay Thai and MMA", "Saturday open mat", "Month to month"],
      highlight: true,
      badge: "Best value"
    },
    {
      name: "Family",
      price: "$219",
      period: "per month",
      summary: "Train together, or drop the kids off and join the next class.",
      features: ["Up to 3 family members", "Kids and adult classes", "Month to month"]
    }
  ]
};
