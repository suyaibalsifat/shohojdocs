import { DocumentAnalysis } from "./types";

export const SAMPLE_DOCS: DocumentAnalysis[] = [
  {
    id: "sample-prescription",
    title: "Hospital Outpatient Prescription (Synthetic)",
    docType: "Medical Prescription",
    summaryBn:
      "এটি একটি সাধারণ প্রেসক্রিপশন। ডাক্তার ২টি ওষুধ ৭ দিনের জন্য দিয়েছেন—সকালে ও রাতে খাবারের পর খেতে হবে। কোনো জ্বর না কমলে ৭ দিন পর আবার দেখাতে বলা হয়েছে।",
    summaryEn:
      "Routine outpatient prescription. Two medicines are prescribed for 7 days after meals. Return for a follow-up in 7 days if fever persists.",
    riskLevel: "SAFE",
    riskReasonBn:
      "কোনো অস্বাভাবিক ফি বা সন্দেহজনক নির্দেশনা পাওয়া যায়নি। ওষুধের মাত্রা পরিষ্কারভাবে লেখা আছে।",
    riskReasonEn:
      "No unusual fees or suspicious instructions found. Dosage timing is clearly specified.",
    deadline: "Follow-up: After 7 days",
    actions: [
      {
        label: "Tab. Cefixime 200mg",
        detail: "১টি করে দিনে ২ বার (সকাল ও রাত), খাবারের পর, ৭ দিন",
        urgent: true,
      },
      {
        label: "Tab. Paracetamol 500mg",
        detail: "জ্বর হলে ১টি করে দিনে সর্বোচ্চ ৩ বার",
        urgent: false,
      },
      {
        label: "Next Visit",
        detail: "পুরনো প্রেসক্রিপশন ও রক্ত পরীক্ষার রিপোর্ট সাথে আনবেন",
        urgent: false,
      },
    ],
    extractedFields: [
      { key: "Patient Age", value: "58 years (Synthetic)" },
      { key: "Duration", value: "7 days" },
      { key: "Diagnosis", value: "Acute febrile illness" },
    ],
    sourceText:
      "Rx (Synthetic Demo)\nPt: Rahim Uddin, 58Y/M\nDx: Acute febrile illness\n1. Tab. Cefixime 200mg - 1+0+1 (after meal) x 7 days\n2. Tab. Paracetamol 500mg - 1 tab SOS for fever (max 3/day)\nAdv: Plenty of oral fluid. Review after 7 days with CBC report.",
    isSimulated: true,
  },
  {
    id: "sample-legal",
    title: "Municipal Holding Tax Notice (Synthetic)",
    docType: "Government / Legal Notice",
    summaryBn:
      "এটি একটি পৌর হোল্ডিং ট্যাক্সের নোটিশ। আগামী ১৫ দিনের মধ্যে বকেয়া ৩,২০০ টাকা পরিশোধ না করলে ১০% জরিমানা যুক্ত হবে। কোনো দালাল ছাড়াই সরাসরি পৌরসভা কাউন্টারে বা অনলাইনে জমা দিন।",
    summaryEn:
      "Municipal holding tax reminder. Pay BDT 3,200 within 15 days to avoid a 10% late surcharge. Pay directly at the municipal counter or official portal.",
    riskLevel: "CAUTION",
    riskReasonBn:
      "১৫ দিনের সময়সীমা আছে—দেরি করলে জরিমানা হবে। শুধু অফিসিয়াল রসিদ নিয়েই টাকা দেবেন।",
    riskReasonEn:
      "Strict 15-day deadline with a 10% penalty. Only pay against an official printed receipt.",
    deadline: "Within 15 days of notice date",
    actions: [
      {
        label: "Amount Due",
        detail: "৩,২০০ টাকা (হোল্ডিং নং: ৪৪-বি, ওয়ার্ড ৭)",
        urgent: true,
      },
      {
        label: "What to Bring",
        detail: "গত বছরের ট্যাক্স রসিদ ও এই নোটিশের কপি",
        urgent: false,
      },
      {
        label: "Safety Tip",
        detail: "কাউকে নগদ টাকা দিয়ে রসিদ ছাড়া আসবেন না",
        urgent: true,
      },
    ],
    extractedFields: [
      { key: "Amount Due", value: "BDT 3,200" },
      { key: "Late Penalty", value: "10% surcharge" },
      { key: "Holding No", value: "44-B (Synthetic)" },
    ],
    sourceText:
      "NOTICE OF ARREAR HOLDING TAX (Synthetic Demo)\nHolding No: 44-B, Ward 07.\nPursuant to Municipal Ordinance Section 84, arrears of BDT 3,200 remain unpaid.\nRemit the full balance within 15 (fifteen) days to avoid an automatic 10% surcharge.",
    isSimulated: true,
  },
  {
    id: "sample-loan",
    title: "Suspicious Instant Loan SMS/Letter (Synthetic)",
    docType: "Financial / Scam Warning",
    summaryBn:
      "সতর্কতা! এই চিঠিতে কোনো জামানত ছাড়াই ৫০,০০০ টাকা লোনের কথা বলে আগে ২,৫০০ টাকা ‘প্রসেসিং ফি’ বিকাশ করতে বলা হয়েছে। এটি প্রতারণা হওয়ার খুব বেশি ঝুঁকি রয়েছে।",
    summaryEn:
      "Warning! This message offers an instant BDT 50,000 loan with no collateral, but demands BDT 2,500 upfront via mobile banking. High risk of advance-fee fraud.",
    riskLevel: "HIGH_RISK",
    riskReasonBn:
      "আসল ব্যাংক বা এনজিও কখনোই লোন দেওয়ার আগে ব্যক্তিগত নম্বরে টাকা পাঠাতে বলে না।",
    riskReasonEn:
      "Legitimate banks/NGOs do not demand upfront processing fees sent to personal mobile numbers.",
    deadline: "Urgent pressure tactic: 'Pay within 2 hours'",
    actions: [
      {
        label: "DO NOT PAY",
        detail: "কোনো ব্যক্তিগত নম্বরে ২,৫০০ টাকা পাঠাবেন না",
        urgent: true,
      },
      {
        label: "Verify First",
        detail: "ব্যাংকের অফিসিয়াল শাখা বা হেল্পলাইনে যোগাযোগ করুন",
        urgent: true,
      },
      {
        label: "Protect Data",
        detail: "NID বা OTP কারও সাথে শেয়ার করবেন না",
        urgent: true,
      },
    ],
    extractedFields: [
      { key: "Offered Loan", value: "BDT 50,000" },
      { key: "Upfront Fee", value: "BDT 2,500 (Red Flag)" },
      { key: "Pressure Tactic", value: "2-hour expiry" },
    ],
    sourceText:
      "CONGRATULATIONS! (Synthetic Scam Demo)\nYour NID is pre-approved for BDT 50,000 instant loan at 2% interest! No documents needed.\nTo release funds immediately, send BDT 2,500 refundable processing fee to personal bKash 017XX-XXXXXX within 2 hours.",
    isSimulated: true,
  },
];
