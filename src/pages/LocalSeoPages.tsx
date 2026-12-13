import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  CalendarClock,
  PhoneCall,
  MapPin,
  Clock,
  Video,
  CheckCircle2,
  Stethoscope,
  ChevronRight,
  HelpCircle,
} from "lucide-react";
import { track } from "../lib/analytics";

export type LocalSeoSlug =
  | "dr-shilpa-sutariya-md-physician-surat"
  | "diabetes-specialist-surat"
  | "thyroid-bp-treatment-surat"
  | "fever-dengue-malaria-typhoid-treatment-surat"
  | "hospital-ipd-varachha-surat";

export interface LocalSeoNavLink {
  slug: LocalSeoSlug;
  path: string;
  navLabel: string;
  shortDesc: string;
}

export const LOCAL_SEO_LINKS: LocalSeoNavLink[] = [
  {
    slug: "dr-shilpa-sutariya-md-physician-surat",
    path: "/dr-shilpa-sutariya-md-physician-surat",
    navLabel: "Dr. Shilpa B. Sutariya (MD Physician)",
    shortDesc: "M.D. (Medicine) Physician in Varachha, Surat",
  },
  {
    slug: "diabetes-specialist-surat",
    path: "/diabetes-specialist-surat",
    navLabel: "Diabetes Care & HbA1c",
    shortDesc: "Diabetes management, HbA1c testing, diet & insulin care",
  },
  {
    slug: "thyroid-bp-treatment-surat",
    path: "/thyroid-bp-treatment-surat",
    navLabel: "Thyroid, BP & Cholesterol",
    shortDesc: "Thyroid disorders, hypertension & cholesterol care",
  },
  {
    slug: "fever-dengue-malaria-typhoid-treatment-surat",
    path: "/fever-dengue-malaria-typhoid-treatment-surat",
    navLabel: "Fever, Dengue, Malaria & Typhoid",
    shortDesc: "Fever evaluation, lab monitoring & IPD care",
  },
  {
    slug: "hospital-ipd-varachha-surat",
    path: "/hospital-ipd-varachha-surat",
    navLabel: "24-Bed Hospital, IPD & Emergency",
    shortDesc: "24×7 emergency, IPD admission, cashless TPA, ECG & lab",
  },
];

interface FaqItem {
  question: string;
  answer: string;
}

interface FeatureCard {
  title: string;
  description: string;
}

interface LocalSeoPageContent {
  slug: LocalSeoSlug;
  path: string;
  title: string;
  metaDescription: string;
  badge: string;
  h1: string;
  subtitle: string;
  introParagraphs: string[];
  highlightsHeading: string;
  highlights: FeatureCard[];
  extraSectionHeading: string;
  extraSectionPoints: string[];
  faqsEn: FaqItem[];
  gujaratiHeading: string;
  gujaratiIntro: string[];
  gujaratiHighlightsHeading: string;
  gujaratiHighlights: string[];
  faqsGu: FaqItem[];
  includePhysicianSchema?: boolean;
}

const HOSPITAL_ADDRESS =
  "428-431, 4th Floor, Royal Arcade, Opp. Sarthana Nature Park, Sarthana Jakat Naka, Varachha, Surat, Gujarat 395006";
const HOSPITAL_PHONE_DISPLAY = "+91 81400 38191";
const HOSPITAL_PHONE_HREF = "tel:+918140038191";
const CANONICAL_ORIGIN = "https://www.newlifehospital.co.in";

const PAGE_DATA: Record<LocalSeoSlug, LocalSeoPageContent> = {
  "dr-shilpa-sutariya-md-physician-surat": {
    slug: "dr-shilpa-sutariya-md-physician-surat",
    path: "/dr-shilpa-sutariya-md-physician-surat",
    title: "Dr. Shilpa B. Sutariya – MD Physician in Varachha, Surat | New Life Hospital",
    metaDescription:
      "Consult Dr. Shilpa B. Sutariya, M.D. (Medicine), PG Diploma in Advanced Diabetes Care, Fellow Leonel Opie & Diabetes – India at New Life Hospital, Sarthana Jakat Naka, Varachha, Surat.",
    badge: "Consultant Physician & Diabetologist",
    h1: "Dr. Shilpa B. Sutariya – MD Physician in Varachha, Surat",
    subtitle:
      "M.D. (Medicine), PG Diploma in Advanced Diabetes Care, Fellow Leonel Opie & Diabetes – India",
    introParagraphs: [
      "Dr. Shilpa B. Sutariya is a qualified Consultant Physician (M.D. Medicine) practicing at New Life Hospital in Sarthana Jakat Naka, Varachha, Surat. With over 17 years of clinical experience in internal medicine, diabetes, and metabolic care, she serves patients across Varachha, Sarthana, Nana Varachha, Mota Varachha, and surrounding areas of Surat.",
      "Her clinical approach focuses on thorough diagnosis, evidence-based medical treatment, clear patient communication, and practical lifestyle guidance for both acute medical illnesses and long-term chronic conditions.",
    ],
    highlightsHeading: "Qualifications & Clinical Areas",
    highlights: [
      {
        title: "M.D. (Medicine)",
        description:
          "Postgraduate specialist training in internal medicine covering acute fevers, infections, respiratory illness, cardiac risk, and multi-system medical care.",
      },
      {
        title: "PG Diploma in Advanced Diabetes Care",
        description:
          "Structured training in Type 1 and Type 2 diabetes management, HbA1c control, insulin therapy, and prevention of diabetic complications.",
      },
      {
        title: "Fellow Leonel Opie & Diabetes – India",
        description:
          "Academic fellowship focus on cardiometabolic health, hypertension, lipid disorders, and comprehensive diabetes care.",
      },
      {
        title: "In-Clinic & Online Video Consultations",
        description:
          "Patients from Varachha, Sarthana, Nana Varachha, Mota Varachha, and across Gujarat can consult in person at Royal Arcade or via online video appointment.",
      },
    ],
    extraSectionHeading: "Conditions Evaluated in OPD & IPD",
    extraSectionPoints: [
      "Diabetes mellitus (Type 2, Type 1, gestational diabetes) and metabolic health",
      "Thyroid disorders, high blood pressure (hypertension), and cholesterol management",
      "Viral fever, dengue, malaria, typhoid, and acute infections requiring close monitoring",
      "Obesity, fatigue, preventive health check-ups, and indoor (IPD) medical care at our 24-bed hospital",
    ],
    faqsEn: [
      {
        question: "What are the qualifications of Dr. Shilpa B. Sutariya?",
        answer:
          "Dr. Shilpa B. Sutariya holds an M.D. (Medicine), a PG Diploma in Advanced Diabetes Care, and is a Fellow Leonel Opie & Diabetes – India.",
      },
      {
        question: "Where does Dr. Shilpa B. Sutariya consult in Surat?",
        answer:
          "She consults at New Life Hospital, 428-431, 4th Floor, Royal Arcade, Opp. Sarthana Nature Park, Sarthana Jakat Naka, Varachha, Surat, Gujarat 395006, convenient for patients from Varachha, Sarthana, Nana Varachha, and Mota Varachha.",
      },
      {
        question: "What are the OPD timings at New Life Hospital?",
        answer:
          "OPD timings are Morning 10:00 AM–1:00 PM (Monday to Sunday) and Evening 6:00–8:00 PM (Monday to Saturday). Emergency services are open 24×7.",
      },
      {
        question: "Can I book an online video consultation with Dr. Shilpa B. Sutariya?",
        answer:
          "Yes, online video consultations are available for follow-ups and non-emergency medical advice. You can book a slot online at our booking page.",
      },
      {
        question: "How do I book an in-clinic appointment?",
        answer:
          "You can request an appointment online through our booking page or call +91 81400 38191 during clinic hours.",
      },
    ],
    gujaratiHeading: "ડૉ. શિલ્પા બી. સુતરિયા – એમ.ડી. ફિઝિશિયન, વરાછા, સુરત",
    gujaratiIntro: [
      "ડૉ. શિલ્પા બી. સુતરિયા ન્યુ લાઈફ હોસ્પિટલ, સરથાણા જકાતનાકા, વરાછા, સુરત ખાતે અનુભવી એમ.ડી. (મેડિસિન) કન્સલ્ટન્ટ ફિઝિશિયન અને ડાયાબિટીસ નિષ્ણાત છે. તેઓ વરાછા, સરથાણા, નાના વરાછા, મોટા વરાછા અને સમગ્ર સુરતના દર્દીઓને વિશ્વસનીય તબીબી સારવાર પૂરી પાડે છે.",
      "તેમની શૈક્ષણિક લાયકાત M.D. (Medicine), PG Diploma in Advanced Diabetes Care અને Fellow Leonel Opie & Diabetes – India છે. ડાયાબિટીસ, થાઇરોઇડ, બ્લડ પ્રેશર, તાવ અને અન્ય સામાન્ય તથા જટિલ રોગોની વૈજ્ઞાનિક નિદાન અને સારવાર ઉપલબ્ધ છે.",
    ],
    gujaratiHighlightsHeading: "મુખ્ય સારવાર અને સુવિધાઓ",
    gujaratiHighlights: [
      "ડાયાબિટીસ, HbA1c તપાસ, ડાયેટ માર્ગદર્શન અને ઇન્સ્યુલિન મેનેજમેન્ટ",
      "થાઇરોઇડ, હાઈ બ્લડ પ્રેશર (BP) અને કોલેસ્ટ્રોલની નિયમિત સારવાર",
      "તાવ, ડેન્ગ્યુ, મેલેરિયા અને ટાઇફોઇડનું નિદાન તથા ૨૪-બેડ હોસ્પિટલમાં IPD દાખલ સુવિધા",
      "દર્દીઓ માટે ઓનલાઈન વિડિયો કન્સલ્ટેશનની સુવિધા ઉપલબ્ધ",
    ],
    faqsGu: [
      {
        question: "ડૉ. શિલ્પા બી. સુતરિયાની લાયકાત શું છે?",
        answer:
          "ડૉ. શિલ્પા બી. સુતરિયા M.D. (Medicine), PG Diploma in Advanced Diabetes Care અને Fellow Leonel Opie & Diabetes – India ધરાવે છે.",
      },
      {
        question: "ન્યુ લાઈફ હોસ્પિટલનો ઓપીડી (OPD) સમય શું છે?",
        answer:
          "સવારે ૧૦:૦૦ થી ૧:૦૦ (સોમવાર થી રવિવાર) અને સાંજે ૬:૦૦ થી ૮:૦૦ (સોમવાર થી શનિવાર). ઇમરજન્સી સેવા ૨૪×૭ ઉપલબ્ધ છે.",
      },
      {
        question: "શું ઓનલાઈન વિડિયો કન્સલ્ટેશન ઉપલબ્ધ છે?",
        answer:
          "હા, ફોલો-અપ અને નોન-ઇમરજન્સી તબીબી સલાહ માટે ઓનલાઈન વિડિયો કન્સલ્ટેશન બુક કરી શકાય છે.",
      },
      {
        question: "અપોઇન્ટમેન્ટ કેવી રીતે બુક કરવી?",
        answer:
          "તમે વેબસાઇટ પર Book Appointment દ્વારા અથવા +91 81400 38191 પર કોલ કરીને અપોઇન્ટમેન્ટ બુક કરી શકો છો.",
      },
    ],
    includePhysicianSchema: true,
  },

  "diabetes-specialist-surat": {
    slug: "diabetes-specialist-surat",
    path: "/diabetes-specialist-surat",
    title: "Diabetes Specialist in Surat | Dr. Shilpa B. Sutariya – New Life Hospital",
    metaDescription:
      "Comprehensive diabetes care in Sarthana Jakat Naka, Varachha, Surat by Dr. Shilpa B. Sutariya. HbA1c and sugar testing, diet counselling, insulin management, and online follow-up.",
    badge: "Diabetes & Metabolic Care",
    h1: "Diabetes Specialist in Varachha, Surat – New Life Hospital",
    subtitle:
      "Structured Diabetes Care, HbA1c Monitoring, Diet Counselling, Insulin Management & Online Follow-ups",
    introParagraphs: [
      "Managing diabetes effectively requires consistent blood sugar monitoring, individualized medication planning, and sustainable nutrition habits. At New Life Hospital in Sarthana Jakat Naka, Varachha, Surat, Dr. Shilpa B. Sutariya (M.D. Medicine, PG Diploma in Advanced Diabetes Care) provides structured diabetes care for patients from Varachha, Sarthana, Nana Varachha, Mota Varachha, and across Surat.",
      "Whether you are newly diagnosed with Type 2 diabetes, need help optimizing HbA1c levels, or require safe insulin dose titration and regular follow-ups, our care plan is tailored to your daily routine and health profile.",
    ],
    highlightsHeading: "Our Diabetes Care Services",
    highlights: [
      {
        title: "HbA1c & Blood Sugar Testing",
        description:
          "In-house laboratory testing for fasting/post-meal blood glucose, HbA1c, kidney function, lipid profile, and routine diabetes screening.",
      },
      {
        title: "Diet & Lifestyle Counselling",
        description:
          "Practical Gujarati and Indian meal planning, portion awareness, weight management, and safe physical activity guidance.",
      },
      {
        title: "Oral Medication & Insulin Management",
        description:
          "Careful selection and adjustment of oral anti-diabetic medicines and insulin regimens, with education on injection technique and low-sugar (hypoglycemia) safety.",
      },
      {
        title: "Online Follow-up Consultations",
        description:
          "Convenient online video follow-ups to review home sugar logs and lab reports without travelling to the hospital for routine dose adjustments.",
      },
    ],
    extraSectionHeading: "When to Consult a Diabetes Doctor",
    extraSectionPoints: [
      "Persistent high fasting or post-meal blood sugar readings or HbA1c above target",
      "Symptoms such as frequent urination, increased thirst, unexplained fatigue, or tingling in feet",
      "Regular screening for eye, kidney, nerve, and heart health in long-standing diabetes",
      "Blood sugar management during pregnancy (gestational diabetes) or alongside blood pressure and cholesterol",
    ],
    faqsEn: [
      {
        question: "How often should I check my HbA1c test?",
        answer:
          "Most people with diabetes check HbA1c every 3 to 6 months depending on how stable their blood sugar levels are, as advised by their physician.",
      },
      {
        question: "Do you provide diet counselling along with diabetes medicines?",
        answer:
          "Yes. Every diabetes consultation includes practical food and lifestyle guidance tailored to everyday meals, work schedule, and weight goals.",
      },
      {
        question: "Is blood sugar and HbA1c testing available at the hospital?",
        answer:
          "Yes, our in-house laboratory at Royal Arcade, Sarthana Jakat Naka, Varachha offers fasting sugar, PPBS, HbA1c, and related metabolic blood tests.",
      },
      {
        question: "Can I review my sugar reports via online video consultation?",
        answer:
          "Yes, existing and non-emergency patients can book an online video follow-up on our /book page to review sugar readings and adjust treatment plans.",
      },
      {
        question: "Does diabetes treatment always require insulin?",
        answer:
          "Not always. Treatment depends on the type of diabetes, blood sugar levels, and overall health; many Type 2 patients are managed with lifestyle changes and oral medications, while insulin is used when clinically needed.",
      },
    ],
    gujaratiHeading: "ડાયાબિટીસ નિષ્ણાત – વરાછા, સરથાણા, સુરત",
    gujaratiIntro: [
      "ન્યુ લાઈફ હોસ્પિટલ, સરથાણા જકાતનાકા, વરાછા, સુરત ખાતે ડૉ. શિલ્પા બી. સુતરિયા દ્વારા ડાયાબિટીસની સંપૂર્ણ અને વૈજ્ઞાનિક સારવાર આપવામાં આવે છે. વરાછા, સરથાણા, નાના વરાછા, મોટા વરાછા અને સુરતના દર્દીઓ માટે નિયમિત સુગર કંટ્રોલ અને મેટાબોલિક સંભાળ ઉપલબ્ધ છે.",
      "અહીં માત્ર દવા જ નહીં, પરંતુ HbA1c તપાસ, રોજિંદા ખોરાક અંગે વ્યવહારુ ડાયેટ માર્ગદર્શન, ઇન્સ્યુલિન મેનેજમેન્ટ અને સમયસર ફોલો-અપ પર ભાર મૂકવામાં આવે છે.",
    ],
    gujaratiHighlightsHeading: "ડાયાબિટીસ સારવારની મુખ્ય સેવાઓ",
    gujaratiHighlights: [
      "હોસ્પિટલમાં જ HbA1c, ફાસ્ટિંગ અને PPBS બ્લડ સુગર ટેસ્ટની સુવિધા",
      "ગુજરાતી ખોરાક મુજબ વ્યવહારુ ડાયેટ અને લાઇફસ્ટાઇલ કાઉન્સેલિંગ",
      "જરૂરિયાત મુજબ દવા અને ઇન્સ્યુલિનના ડોઝનું સુરક્ષિત મેનેજમેન્ટ",
      "ઘરે બેઠા રિપોર્ટ બતાવવા માટે ઓનલાઈન વિડિયો ફોલો-અપ સુવિધા",
    ],
    faqsGu: [
      {
        question: "HbA1c ટેસ્ટ કેટલા સમયે કરાવવો જોઈએ?",
        answer:
          "સામાન્ય રીતે ડોક્ટરની સલાહ મુજબ દર ૩ થી ૬ મહિને HbA1c ટેસ્ટ કરાવવો ઉપયોગી રહે છે.",
      },
      {
        question: "શું હોસ્પિટલમાં ડાયાબિટીસના રિપોર્ટ માટે લેબોરેટરી છે?",
        answer:
          "હા, રોયલ આર્કેડ, સરથાણા જકાતનાકા ખાતે ઇન-હાઉસ લેબોરેટરીમાં બ્લડ સુગર, HbA1c અને અન્ય જરૂરી રિપોર્ટ ઉપલબ્ધ છે.",
      },
      {
        question: "શું ડાયાબિટીસના ફોલો-અપ માટે ઓનલાઈન વિડિયો કન્સલ્ટેશન થઈ શકે?",
        answer:
          "હા, નિયમિત સુગર રિપોર્ટ અને દવાના ફોલો-અપ માટે ઓનલાઈન વિડિયો કન્સલ્ટેશન ઉપલબ્ધ છે.",
      },
      {
        question: "ડાયાબિટીસમાં ડાયેટ માર્ગદર્શન આપવામાં આવે છે?",
        answer:
          "હા, દર્દીની ઉંમર, વજન અને સુગર લેવલ મુજબ રોજિંદા ખોરાક અને કસરત અંગે માર્ગદર્શન આપવામાં આવે છે.",
      },
    ],
  },

  "thyroid-bp-treatment-surat": {
    slug: "thyroid-bp-treatment-surat",
    path: "/thyroid-bp-treatment-surat",
    title: "Thyroid & Blood Pressure Treatment in Surat | New Life Hospital",
    metaDescription:
      "Medical evaluation and management for thyroid disorders, high blood pressure (hypertension), and cholesterol in Sarthana Jakat Naka, Varachha, Surat by Dr. Shilpa B. Sutariya.",
    badge: "Thyroid, BP & Lipid Care",
    h1: "Thyroid, Blood Pressure & Cholesterol Treatment in Varachha, Surat",
    subtitle:
      "Evidence-Based Care for Hypothyroidism, Hyperthyroidism, Hypertension & High Cholesterol",
    introParagraphs: [
      "Thyroid imbalances, high blood pressure (hypertension), and elevated cholesterol often develop quietly without obvious early symptoms, yet timely diagnosis and regular medical follow-up significantly protect long-term heart, brain, and metabolic health. At New Life Hospital, Sarthana Jakat Naka, Varachha, Surat, Dr. Shilpa B. Sutariya provides structured evaluation and ongoing management for patients across Varachha, Sarthana, Nana Varachha, Mota Varachha, and Surat.",
      "We focus on accurate laboratory testing, individualized medicine dosing, ECG assessment when needed, and sustainable lifestyle adjustments.",
    ],
    highlightsHeading: "Conditions We Manage",
    highlights: [
      {
        title: "Thyroid Disorders (Hypo & Hyperthyroidism)",
        description:
          "Evaluation of TSH, Free T3, and Free T4 levels, dose titration for hypothyroidism or hyperthyroidism, pregnancy thyroid monitoring, and symptom relief.",
      },
      {
        title: "Blood Pressure (Hypertension)",
        description:
          "Accurate BP assessment, ambulatory/home BP log review, heart and kidney protection planning, and medication optimization to avoid fluctuations.",
      },
      {
        title: "Cholesterol & Lipid Disorders",
        description:
          "Comprehensive lipid profile assessment (LDL, HDL, triglycerides), cardiovascular risk evaluation, diet counselling, and medical therapy where indicated.",
      },
      {
        title: "Integrated Cardiometabolic Follow-Up",
        description:
          "Coordinated care when thyroid, BP, cholesterol, obesity, or diabetes occur together, available both in-clinic and via online video follow-up.",
      },
    ],
    extraSectionHeading: "Common Symptoms & Screening Signs",
    extraSectionPoints: [
      "Unexplained fatigue, weight changes, hair thinning, cold/heat sensitivity, or irregular periods (thyroid evaluation)",
      "Frequent headaches, dizziness, heaviness in the head, or borderline high BP readings at home",
      "Family history of heart disease, stroke, high cholesterol, or diabetes",
      "Routine preventive ECG, lipid profile, kidney function, and thyroid panel testing available at our centre",
    ],
    faqsEn: [
      {
        question: "What tests are needed to diagnose a thyroid problem?",
        answer:
          "A simple blood test checking TSH (and Free T3/T4 or thyroid antibodies when advised) helps evaluate thyroid function accurately.",
      },
      {
        question: "Can high blood pressure be present without symptoms?",
        answer:
          "Yes, hypertension often causes no early symptoms, which is why regular blood pressure checks and timely physician review are important.",
      },
      {
        question: "How should I prepare for a cholesterol (lipid profile) blood test?",
        answer:
          "Your doctor or lab will guide you; often a 9–12 hour overnight fast with plain water is advised for accurate triglyceride and lipid readings.",
      },
      {
        question: "Is ECG testing available for patients with high BP or cholesterol?",
        answer:
          "Yes, in-house ECG and pathology lab services are available at New Life Hospital in Sarthana Jakat Naka, Varachha, Surat.",
      },
      {
        question: "Can I get thyroid and BP medicine follow-ups online?",
        answer:
          "Yes, once evaluated, routine report reviews and prescription follow-ups can be scheduled through our online video consultation booking.",
      },
    ],
    gujaratiHeading: "થાઇરોઇડ, બ્લડ પ્રેશર (BP) અને કોલેસ્ટ્રોલની સારવાર – વરાછા, સુરત",
    gujaratiIntro: [
      "થાઇરોઇડ, હાઈ બ્લડ પ્રેશર (BP) અને કોલેસ્ટ્રોલની સમસ્યા ઘણીવાર શરૂઆતમાં કોઈ મોટા લક્ષણ વગર વધે છે. ન્યુ લાઈફ હોસ્પિટલ, સરથાણા જકાતનાકા, વરાછા, સુરત ખાતે વરાછા, સરથાણા, નાના વરાછા અને મોટા વરાછાના દર્દીઓ માટે યોગ્ય તપાસ અને નિયમિત સારવાર ઉપલબ્ધ છે.",
      "ડૉ. શિલ્પા બી. સુતરિયા (M.D. Medicine) દ્વારા લેબ રિપોર્ટ, ECG અને દર્દીની સ્થિતિ અનુસાર સચોટ દવા તથા ખોરાક-જીવનશૈલી અંગે માર્ગદર્શન આપવામાં આવે છે.",
    ],
    gujaratiHighlightsHeading: "મુખ્ય સારવાર સેવાઓ",
    gujaratiHighlights: [
      "હાઇપોથાઇરોઇડિઝમ અને હાઇપરથાઇરોઇડિઝમ માટે TSH, T3, T4 તપાસ અને દવા મેનેજમેન્ટ",
      "હાઈ બ્લડ પ્રેશર (હાયપરટેન્શન) નું નિયમિત મોનિટરિંગ અને હૃદય-કિડની સુરક્ષા માર્ગદર્શન",
      "કોલેસ્ટ્રોલ અને ટ્રાઇગ્લિસરાઇડ માટે લિપિડ પ્રોફાઇલ તપાસ તથા સારવાર",
      "હોસ્પિટલમાં જ ECG, લેબોરેટરી અને ઓનલાઈન ફોલો-અપ સુવિધા",
    ],
    faqsGu: [
      {
        question: "થાઇરોઇડની તપાસ માટે કયો રિપોર્ટ કરાવવો પડે?",
        answer:
          "સામાન્ય રીતે TSH અને જરૂર મુજબ Free T3, Free T4 બ્લડ ટેસ્ટ દ્વારા થાઇરોઇડની સ્થિતિ જાણી શકાય છે.",
      },
      {
        question: "શું હાઈ બ્લડ પ્રેશરના કોઈ લક્ષણ ન હોય તો પણ સારવાર જરૂરી છે?",
        answer:
          "હા, ઘણા દર્દીઓને શરૂઆતમાં કોઈ લક્ષણ નથી જણાતા, છતાં હૃદય અને કિડનીના રક્ષણ માટે નિયમિત તપાસ અને ડોક્ટરની સલાહ જરૂરી છે.",
      },
      {
        question: "શું હોસ્પિટલમાં ECG અને લિપિડ પ્રોફાઇલ રિપોર્ટ થઈ જાય છે?",
        answer:
          "હા, ન્યુ લાઈફ હોસ્પિટલ, સરથાણા જકાતનાકા ખાતે ECG અને લેબોરેટરી બંને સુવિધા ઉપલબ્ધ છે.",
      },
      {
        question: "શું થાઇરોઇડ અને BP ના રિપોર્ટ બતાવવા ઓનલાઈન વિડિયો કન્સલ્ટેશન મળી શકે?",
        answer:
          "હા, નિયમિત રિપોર્ટ રિવ્યુ અને ફોલો-અપ માટે ઓનલાઈન વિડિયો કન્સલ્ટેશન બુક કરી શકાય છે.",
      },
    ],
  },

  "fever-dengue-malaria-typhoid-treatment-surat": {
    slug: "fever-dengue-malaria-typhoid-treatment-surat",
    path: "/fever-dengue-malaria-typhoid-treatment-surat",
    title: "Fever, Dengue, Malaria & Typhoid Treatment in Surat | New Life Hospital",
    metaDescription:
      "Timely fever evaluation, dengue, malaria, and typhoid diagnosis, platelet monitoring, and 24×7 IPD hospital admission in Sarthana Jakat Naka, Varachha, Surat.",
    badge: "Acute Fever & Infection Care",
    h1: "Fever, Dengue, Malaria & Typhoid Treatment in Varachha, Surat",
    subtitle:
      "Systematic Fever Evaluation, Diagnostic Testing, Warning-Sign Monitoring & 24×7 IPD Admission",
    introParagraphs: [
      "Seasonal and persistent fevers require careful clinical examination rather than guesswork or self-medication. At New Life Hospital in Sarthana Jakat Naka, Varachha, Surat, Dr. Shilpa B. Sutariya (M.D. Medicine) evaluates acute and prolonged fevers including viral fever, dengue, malaria, typhoid, and respiratory or urinary infections for residents of Varachha, Sarthana, Nana Varachha, Mota Varachha, and Surat.",
      "With in-house pathology lab support and a 24-bed indoor facility open 24×7 for emergencies, patients receive timely diagnosis, fluid management, and hospital admission whenever warning signs appear.",
    ],
    highlightsHeading: "Fever & Infection Evaluation",
    highlights: [
      {
        title: "Dengue Fever & Platelet Monitoring",
        description:
          "Early NS1 antigen / IgM testing, regular CBC and hematocrit/platelet tracking, guided hydration, and immediate IPD observation when needed.",
      },
      {
        title: "Malaria Diagnosis & Treatment",
        description:
          "Rapid malaria antigen and peripheral smear evaluation with appropriate protocol-based medical treatment and follow-up.",
      },
      {
        title: "Typhoid & Prolonged Fever Workup",
        description:
          "Clinical evaluation for step-ladder fever, abdominal discomfort, weakness, and targeted blood tests for safe antibiotic selection.",
      },
      {
        title: "24×7 IPD Admission Support",
        description:
          "Supervised indoor admission with IV fluids, vitals monitoring, nursing care, and cashless insurance/TPA assistance for patients needing hospital stay.",
      },
    ],
    extraSectionHeading: "Warning Signs: When to Get Admitted Immediately",
    extraSectionPoints: [
      "Persistent vomiting, inability to drink fluids, or signs of dehydration and severe weakness",
      "Dropping platelet count, rising hematocrit, bleeding from gums/nose, or abdominal pain in dengue",
      "High fever with chills, confusion, drowsiness, breathing difficulty, or very low blood pressure",
      "Fever in elderly patients, pregnant women, or people with diabetes, kidney, or heart conditions",
    ],
    faqsEn: [
      {
        question: "When should I visit a doctor for fever?",
        answer:
          "Consult a physician if fever lasts more than 2 days, is very high, comes with severe body ache or chills, or if you have underlying conditions like diabetes.",
      },
      {
        question: "Do all dengue patients need hospital admission?",
        answer:
          "No. Many mild dengue cases can be managed at home with regular blood count monitoring and fluids, while patients with warning signs, vomiting, dehydration, or significant platelet drop require IPD admission.",
      },
      {
        question: "Are dengue, malaria, and typhoid tests available at New Life Hospital?",
        answer:
          "Yes, in-house laboratory testing for CBC, platelet count, dengue NS1/IgM, malaria, and typhoid workups is available at our Sarthana Jakat Naka hospital.",
      },
      {
        question: "What if fever worsens at night or on Sunday?",
        answer:
          "Our emergency and IPD admission services operate 24×7, and morning OPD is also open on Sundays from 10:00 AM to 1:00 PM.",
      },
      {
        question: "Should I take painkillers or antibiotics on my own for fever?",
        answer:
          "Avoid self-medicating with NSAIDs (like ibuprofen or diclofenac) or unprescribed antibiotics during fever, especially when dengue is possible. Always consult a qualified physician.",
      },
    ],
    gujaratiHeading: "તાવ, ડેન્ગ્યુ, મેલેરિયા અને ટાઇફોઇડની સારવાર – વરાછા, સુરત",
    gujaratiIntro: [
      "વારંવાર આવતો કે લાંબો ચાલતો તાવ અવગણવો ન જોઈએ. ન્યુ લાઈફ હોસ્પિટલ, સરથાણા જકાતનાકા, વરાછા, સુરત ખાતે વરાછા, સરથાણા, નાના વરાછા અને મોટા વરાછાના દર્દીઓ માટે વાયરલ તાવ, ડેન્ગ્યુ, મેલેરિયા અને ટાઇફોઇડનું સચોટ નિદાન તથા સારવાર ઉપલબ્ધ છે.",
      "હોસ્પિટલમાં જ લેબોરેટરી રિપોર્ટ (CBC, પ્લેટલેટ, ડેન્ગ્યુ, મેલેરિયા, ટાઇફોઇડ) અને જરૂર જણાય ત્યારે ૨૪×૭ IPD દાખલ થવાની સંપૂર્ણ સુવિધા ઉપલબ્ધ છે.",
    ],
    gujaratiHighlightsHeading: "હોસ્પિટલમાં ક્યારે દાખલ થવાની જરૂર પડે?",
    gujaratiHighlights: [
      "સતત ઉલટી થવી, પાણી ન પી શકવું અથવા વધુ પડતી નબળાઈ લાગવી",
      "ડેન્ગ્યુમાં પ્લેટલેટ (કણ) ઝડપથી ઘટવા, પેટમાં દુખાવો કે નાક-પેઢામાંથી લોહી આવવું",
      "વધુ તાવ સાથે શ્વાસ ચડવો, ચક્કર આવવા, બેભાન જેવું લાગવું કે BP ઘટી જવું",
      "ડાયાબિટીસ, હૃદય કે કિડનીના દર્દીઓ અને વડીલોમાં તીવ્ર તાવ",
    ],
    faqsGu: [
      {
        question: "તાવ આવે ત્યારે ડોક્ટરને ક્યારે બતાવવું જોઈએ?",
        answer:
          "જો તાવ ૨ દિવસથી વધુ રહે, ખૂબ ઠંડી લાગે, અશક્તિ કે ઉલટી થાય અથવા ડાયાબિટીસ હોય તો તરત એમ.ડી. ફિઝિશિયનની સલાહ લેવી જોઈએ.",
      },
      {
        question: "શું દરેક ડેન્ગ્યુના દર્દીને હોસ્પિટલમાં દાખલ કરવા પડે છે?",
        answer:
          "ના, સામાન્ય ડેન્ગ્યુમાં નિયમિત રિપોર્ટ અને પ્રવાહી સાથે ઘરે સારવાર થઈ શકે છે, પરંતુ ચેતવણીના લક્ષણો, ઉલટી કે પ્લેટલેટ ઘટે ત્યારે IPD દાખલ થવું સુરક્ષિત રહે છે.",
      },
      {
        question: "શું ડેન્ગ્યુ, મેલેરિયા અને ટાઇફોઇડના રિપોર્ટ હોસ્પિટલમાં જ થાય છે?",
        answer:
          "હા, ન્યુ લાઈફ હોસ્પિટલમાં ઇન-હાઉસ લેબોરેટરીમાં બધા જરૂરી તાવના રિપોર્ટ ઉપલબ્ધ છે.",
      },
      {
        question: "રાત્રે તાવ વધી જાય તો શું ઇમરજન્સી સુવિધા ઉપલબ્ધ છે?",
        answer:
          "હા, અમારી હોસ્પિટલમાં ૨૪×૭ ઇમરજન્સી અને IPD દાખલ સુવિધા ચાલુ રહે છે.",
      },
    ],
  },

  "hospital-ipd-varachha-surat": {
    slug: "hospital-ipd-varachha-surat",
    path: "/hospital-ipd-varachha-surat",
    title: "Hospital & IPD Admission in Varachha, Surat | New Life Hospital",
    metaDescription:
      "24-bed hospital in Sarthana Jakat Naka, Varachha, Surat offering 24×7 emergency care, IPD admission, cashless hospitalization with insurance/TPA, ECG, and in-house lab.",
    badge: "24-Bed Hospital & 24×7 Emergency",
    h1: "24-Bed Hospital, Emergency & IPD Admission in Varachha, Surat",
    subtitle:
      "24×7 Emergency Care, Supervised Indoor Admission (IPD), Cashless Insurance / TPA, ECG & Pathology Lab",
    introParagraphs: [
      "New Life Hospital is a 24-bed indoor medical hospital located at 4th Floor, Royal Arcade, Opposite Sarthana Nature Park, Sarthana Jakat Naka, Varachha, Surat. We serve families from Varachha, Sarthana, Nana Varachha, Mota Varachha, and across Surat with round-the-clock emergency care and supervised inpatient medical treatment.",
      "Led by Dr. Shilpa B. Sutariya (M.D. Medicine), our hospital combines clean indoor wards, trained nursing staff, in-house ECG and laboratory diagnostics, and supportive cashless insurance/TPA desk assistance for smooth admissions.",
    ],
    highlightsHeading: "Hospital Facilities & Services",
    highlights: [
      {
        title: "24-Bed Indoor Facility (IPD)",
        description:
          "Clean, well-monitored general and private indoor beds designed for safe recovery in fevers, infections, diabetes emergencies, BP crises, and general medical conditions.",
      },
      {
        title: "24×7 Emergency Medical Care",
        description:
          "Round-the-clock emergency evaluation, stabilization, IV medication, oxygen support, and immediate admission when medically required.",
      },
      {
        title: "Cashless Hospitalization (Insurance & TPA)",
        description:
          "Dedicated desk guidance for cashless admission and reimbursement documentation with partnered health insurance companies and TPAs (subject to policy terms).",
      },
      {
        title: "In-House ECG & Pathology Lab",
        description:
          "Prompt ECG and blood/urine laboratory investigations under one roof so treatment decisions are not delayed.",
      },
    ],
    extraSectionHeading: "What to Bring for IPD Admission or Cashless Processing",
    extraSectionPoints: [
      "Government photo ID (Aadhaar card) of the patient and attendant",
      "Health insurance e-card / policy copy for cashless TPA pre-authorization",
      "Previous prescriptions, recent blood test reports, and list of current daily medicines",
      "For urgent admission inquiries, call +91 81400 38191 anytime (24×7 emergency)",
    ],
    faqsEn: [
      {
        question: "How many beds does New Life Hospital in Varachha have?",
        answer:
          "New Life Hospital is a 24-bed medical hospital providing supervised indoor (IPD) admission and 24×7 emergency care in Sarthana Jakat Naka, Varachha, Surat.",
      },
      {
        question: "Is cashless mediclaim / TPA facility available?",
        answer:
          "Yes, we support cashless hospitalization with partnered health insurance providers and TPAs, subject to your policy terms and TPA approval, as well as reimbursement documentation.",
      },
      {
        question: "Are emergency admissions open at night and on Sundays?",
        answer:
          "Yes, emergency medical care and IPD admission are available 24×7, including nights, Sundays, and holidays.",
      },
      {
        question: "Are ECG and blood tests available inside the hospital?",
        answer:
          "Yes, in-house ECG and pathology lab facilities are available at the hospital for both OPD and IPD patients.",
      },
      {
        question: "Where is New Life Hospital located?",
        answer:
          "We are located at 428-431, 4th Floor, Royal Arcade, Opp. Sarthana Nature Park, Sarthana Jakat Naka, Varachha, Surat, Gujarat 395006, easily reachable from Varachha, Sarthana, Nana Varachha, and Mota Varachha.",
      },
    ],
    gujaratiHeading: "૨૪-બેડ હોસ્પિટલ, ૨૪×૭ ઇમરજન્સી અને IPD દાખલ સુવિધા – વરાછા, સુરત",
    gujaratiIntro: [
      "ન્યુ લાઈફ હોસ્પિટલ, ચોથો માળ, રોયલ આર્કેડ, સરથાણા નેચર પાર્ક સામે, સરથાણા જકાતનાકા, વરાછા, સુરત ખાતે આવેલી ૨૪-બેડની સુવિધાયુક્ત મેડિકલ હોસ્પિટલ છે. વરાછા, સરથાણા, નાના વરાછા, મોટા વરાછા અને સુરતના પરિવારો માટે અહીં ૨૪×૭ ઇમરજન્સી અને ઇન્ડોર (IPD) સારવાર ઉપલબ્ધ છે.",
      "અહીં સ્વચ્છ વોર્ડ, તાલીમબદ્ધ નર્સિંગ સ્ટાફ, ઇન-હાઉસ ECG તથા લેબોરેટરી અને મેડિક્લેમ / TPA દ્વારા કેશલેસ દાખલ થવા માટે માર્ગદર્શન ઉપલબ્ધ છે.",
    ],
    gujaratiHighlightsHeading: "હોસ્પિટલની મુખ્ય સુવિધાઓ",
    gujaratiHighlights: [
      "૨૪-બેડની સ્વચ્છ અને સુરક્ષિત ઇન્ડોર (IPD) દાખલ સુવિધા",
      "રાત-દિવસ ૨૪×૭ ઇમરજન્સી તબીબી સારવાર",
      "ઇન્સ્યુરન્સ / TPA સાથે કેશલેસ હોસ્પિટલાઇઝેશન (પોલિસીના નિયમો મુજબ)",
      "હોસ્પિટલમાં જ ECG અને પેથોલોજી લેબોરેટરીની સુવિધા",
    ],
    faqsGu: [
      {
        question: "ન્યુ લાઈફ હોસ્પિટલમાં કેટલા બેડની સુવિધા છે?",
        answer:
          "ન્યુ લાઈફ હોસ્પિટલમાં ૨૪ બેડની ઇન્ડોર (IPD) સુવિધા તથા ૨૪×૭ ઇમરજન્સી સેવા ઉપલબ્ધ છે.",
      },
      {
        question: "શું અહીં કેશલેસ મેડિક્લેમ (Insurance / TPA) સુવિધા ઉપલબ્ધ છે?",
        answer:
          "હા, પાર્ટનર ઇન્સ્યુરન્સ કંપનીઓ અને TPA સાથે પોલિસીના નિયમો મુજબ કેશલેસ દાખલ સુવિધા તથા રિઇમ્બર્સમેન્ટ પેપરવર્કમાં સહાય આપવામાં આવે છે.",
      },
      {
        question: "શું ECG અને લેબોરેટરી રિપોર્ટ હોસ્પિટલમાં જ થઈ જાય છે?",
        answer:
          "હા, OPD અને IPD બંને દર્દીઓ માટે હોસ્પિટલમાં જ ECG અને લેબોરેટરી ઉપલબ્ધ છે.",
      },
      {
        question: "ઇમરજન્સી દાખલ માટે સંપર્ક નંબર કયો છે?",
        answer:
          "ઇમરજન્સી કે દાખલ સંબંધિત માહિતી માટે તમે +91 81400 38191 પર સંપર્ક કરી શકો છો.",
      },
    ],
  },
};

const upsertMetaTag = (
  selector: string,
  attrName: "name" | "property",
  attrValue: string,
  content: string
) => {
  let tag = document.querySelector<HTMLMetaElement>(selector);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attrName, attrValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
};

export const LocalSeoPage = ({ slug }: { slug: LocalSeoSlug }) => {
  const page = PAGE_DATA[slug];
  const canonicalUrl = `${CANONICAL_ORIGIN}${page.path}`;
  const relatedPages = LOCAL_SEO_LINKS.filter((item) => item.slug !== slug);

  useEffect(() => {
    document.title = page.title;

    upsertMetaTag('meta[name="description"]', "name", "description", page.metaDescription);
    upsertMetaTag('meta[property="og:type"]', "property", "og:type", "website");
    upsertMetaTag('meta[property="og:site_name"]', "property", "og:site_name", "New Life Hospital");
    upsertMetaTag('meta[property="og:title"]', "property", "og:title", page.title);
    upsertMetaTag('meta[property="og:description"]', "property", "og:description", page.metaDescription);
    upsertMetaTag('meta[property="og:url"]', "property", "og:url", canonicalUrl);
    upsertMetaTag('meta[property="og:image"]', "property", "og:image", `${CANONICAL_ORIGIN}/doctor.jpg`);
    upsertMetaTag('meta[property="og:locale"]', "property", "og:locale", "en_IN");
    upsertMetaTag('meta[name="twitter:title"]', "name", "twitter:title", page.title);
    upsertMetaTag('meta[name="twitter:description"]', "name", "twitter:description", page.metaDescription);

    let canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement("link");
      canonicalLink.rel = "canonical";
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.href = canonicalUrl;

    const allFaqs = [...page.faqsEn, ...page.faqsGu];
    const graph: Record<string, unknown>[] = [
      {
        "@type": ["Hospital", "MedicalClinic"],
        "@id": `${CANONICAL_ORIGIN}/#hospital`,
        name: "New Life Hospital",
        alternateName: "NewLife Hospital Surat & Diabetes Center",
        url: canonicalUrl,
        telephone: "+91 81400 38191",
        image: `${CANONICAL_ORIGIN}/doctor.jpg`,
        logo: `${CANONICAL_ORIGIN}/logo.png`,
        address: {
          "@type": "PostalAddress",
          streetAddress:
            "428-431, 4th Floor, Royal Arcade, Opp. Sarthana Nature Park, Sarthana Jakat Naka, Varachha",
          addressLocality: "Surat",
          addressRegion: "Gujarat",
          postalCode: "395006",
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 21.2286704,
          longitude: 72.8954458,
        },
        openingHours: "Mo-Su 00:00-23:59",
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
              "Sunday",
            ],
            opens: "10:00",
            closes: "13:00",
          },
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
            ],
            opens: "18:00",
            closes: "20:00",
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${canonicalUrl}#faq`,
        mainEntity: allFaqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ];

    if (page.includePhysicianSchema) {
      graph.push({
        "@type": "Physician",
        "@id": `${CANONICAL_ORIGIN}/#physician`,
        name: "Dr. Shilpa B. Sutariya",
        honorificPrefix: "Dr.",
        jobTitle: "Consultant Physician (M.D. Medicine) & Diabetologist",
        description:
          "M.D. (Medicine), PG Diploma in Advanced Diabetes Care, Fellow Leonel Opie & Diabetes – India",
        hasCredential: [
          "M.D. (Medicine)",
          "PG Diploma in Advanced Diabetes Care",
          "Fellow Leonel Opie & Diabetes – India",
        ],
        medicalSpecialty: ["InternalMedicine", "Endocrine", "PrimaryCare"],
        telephone: "+91 81400 38191",
        image: `${CANONICAL_ORIGIN}/doctor.jpg`,
        url: canonicalUrl,
        worksFor: {
          "@id": `${CANONICAL_ORIGIN}/#hospital`,
        },
      });
    }

    const existingScript = document.querySelector('script[data-local-seo-ld="true"]');
    if (existingScript) {
      existingScript.remove();
    }
    const ldScript = document.createElement("script");
    ldScript.type = "application/ld+json";
    ldScript.setAttribute("data-local-seo-ld", "true");
    ldScript.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@graph": graph,
    });
    document.head.appendChild(ldScript);

    return () => {
      ldScript.remove();
    };
  }, [page, canonicalUrl]);

  return (
    <div className="pt-20 md:pt-24 pb-16 md:pb-24 bg-gray-50/40">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 md:space-y-10">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="text-xs sm:text-sm text-gray-500 flex flex-wrap items-center gap-1.5">
          <a href="/" className="hover:text-primary transition-colors">
            Home
          </a>
          <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
          <a href="/services" className="hover:text-primary transition-colors">
            Services
          </a>
          <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
          <span className="text-gray-800 font-medium">{page.badge}</span>
        </nav>

        {/* Hero / Header Card (English) */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 shadow-sm border border-gray-100">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 text-primary text-xs sm:text-sm font-semibold mb-4">
            <Stethoscope className="w-4 h-4" />
            <span>{page.badge}</span>
          </div>

          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 tracking-tight leading-tight">
            {page.h1}
          </h1>
          <p className="text-base sm:text-lg font-medium text-primary mt-3">
            {page.subtitle}
          </p>

          <div className="mt-5 space-y-3.5 text-gray-600 text-sm sm:text-base leading-relaxed">
            {page.introParagraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          {/* Primary CTAs */}
          <div className="mt-7 flex flex-col sm:flex-row flex-wrap gap-3">
            <Link
              to="/book"
              onClick={() =>
                track("book_appointment_click", {
                  button_location: "section",
                  booking_type: "in_clinic",
                })
              }
              className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white font-bold px-7 py-3.5 rounded-xl shadow-md shadow-primary/25 transition-all text-sm sm:text-base"
            >
              <CalendarClock className="w-5 h-5 flex-shrink-0" />
              <span>Book Appointment</span>
            </Link>
            <Link
              to="/book?mode=online"
              onClick={() =>
                track("online_consultation_click", {
                  button_location: "section",
                  booking_type: "online",
                })
              }
              className="inline-flex items-center justify-center gap-2 bg-blue-50 hover:bg-blue-100 text-primary border border-primary/20 font-bold px-6 py-3.5 rounded-xl transition-all text-sm sm:text-base"
            >
              <Video className="w-5 h-5 flex-shrink-0" />
              <span>Online Video Consultation</span>
            </Link>
            <a
              href={HOSPITAL_PHONE_HREF}
              className="inline-flex items-center justify-center gap-2 bg-white hover:bg-gray-50 text-gray-800 border border-gray-200 font-semibold px-6 py-3.5 rounded-xl transition-all text-sm sm:text-base"
            >
              <PhoneCall className="w-4 h-4 text-green-600 flex-shrink-0" />
              <span>{HOSPITAL_PHONE_DISPLAY}</span>
            </a>
          </div>
        </section>

        {/* Highlights Grid (English) */}
        <section className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
            {page.highlightsHeading}
          </h2>
          <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
            {page.highlights.map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm border border-gray-100"
              >
                <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Key Clinical Points + Clinic Info */}
        <section className="grid lg:grid-cols-5 gap-6">
          <div className="lg:col-span-3 bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gray-100">
            <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-4">
              {page.extraSectionHeading}
            </h2>
            <ul className="space-y-3">
              {page.extraSectionPoints.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm sm:text-base text-gray-700 leading-relaxed"
                >
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 pt-4 border-t border-gray-100 text-xs sm:text-sm text-gray-500">
              Serving patients from Varachha, Sarthana, Nana Varachha, Mota Varachha, Sarthana Jakat Naka, and across Surat.
            </p>
          </div>

          <div className="lg:col-span-2 bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gray-100 space-y-4">
            <h2 className="text-lg sm:text-xl font-bold text-gray-900">
              Hospital Timings &amp; Address
            </h2>

            <div className="flex items-start gap-3 text-sm text-gray-700">
              <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <p className="leading-relaxed">{HOSPITAL_ADDRESS}</p>
            </div>

            <div className="flex items-start gap-3 text-sm text-gray-700">
              <Clock className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p>
                  <strong>Morning OPD:</strong> 10:00 AM–1:00 PM (Mon–Sun)
                </p>
                <p>
                  <strong>Evening OPD:</strong> 6:00–8:00 PM (Mon–Sat)
                </p>
                <p className="text-green-700 font-semibold">Emergency: 24×7 Open</p>
              </div>
            </div>

            <div className="flex items-center gap-3 text-sm text-gray-700">
              <PhoneCall className="w-5 h-5 text-primary flex-shrink-0" />
              <a
                href={HOSPITAL_PHONE_HREF}
                className="font-semibold text-gray-900 hover:text-primary"
              >
                {HOSPITAL_PHONE_DISPLAY}
              </a>
            </div>

            <div className="pt-2 border-t border-gray-100 space-y-2">
              <Link
                to="/book"
                onClick={() =>
                  track("book_appointment_click", {
                    button_location: "section",
                    booking_type: "in_clinic",
                  })
                }
                className="w-full inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white font-semibold py-2.5 px-4 rounded-xl text-sm transition-colors"
              >
                <CalendarClock className="w-4 h-4" />
                <span>Book Appointment</span>
              </Link>
              <Link
                to="/book?mode=online"
                onClick={() =>
                  track("online_consultation_click", {
                    button_location: "section",
                    booking_type: "online",
                  })
                }
                className="w-full inline-flex items-center justify-center gap-2 bg-blue-50 hover:bg-blue-100 text-primary font-semibold py-2.5 px-4 rounded-xl text-sm transition-colors"
              >
                <Video className="w-4 h-4" />
                <span>Book Online Video Consultation</span>
              </Link>
            </div>
          </div>
        </section>

        {/* FAQs (English) */}
        <section className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gray-100">
          <div className="flex items-center gap-2 mb-5">
            <HelpCircle className="w-5 h-5 text-primary" />
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="divide-y divide-gray-100">
            {page.faqsEn.map((faq) => (
              <div key={faq.question} className="py-4 first:pt-0 last:pb-0">
                <h3 className="text-sm sm:text-base font-bold text-gray-900 mb-1.5">
                  {faq.question}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Gujarati Section (Below English) */}
        <section
          lang="gu"
          className="bg-white rounded-3xl p-6 sm:p-10 shadow-sm border border-blue-100 space-y-6"
        >
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-blue-50 text-primary text-xs font-semibold">
            ગુજરાતી માહિતી (Gujarati)
          </div>

          <h2 className="text-xl sm:text-3xl font-bold text-gray-900 leading-snug">
            {page.gujaratiHeading}
          </h2>

          <div className="space-y-3 text-gray-700 text-sm sm:text-base leading-relaxed">
            {page.gujaratiIntro.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div>
            <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-3">
              {page.gujaratiHighlightsHeading}
            </h3>
            <ul className="space-y-2.5">
              {page.gujaratiHighlights.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm sm:text-base text-gray-700"
                >
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-gray-50 rounded-2xl p-4 sm:p-5 text-sm text-gray-700 space-y-1.5">
            <p>
              <strong>સરનામું:</strong> 428-431, ચોથો માળ, રોયલ આર્કેડ, સરથાણા નેચર પાર્ક સામે, સરથાણા જકાતનાકા, વરાછા, સુરત, ગુજરાત 395006
            </p>
            <p>
              <strong>OPD સમય:</strong> સવારે 10:00 AM–1:00 PM (સોમ–રવિ) · સાંજે 6:00–8:00 PM (સોમ–શનિ) · ઇમરજન્સી 24×7
            </p>
            <p>
              <strong>ફોન:</strong>{" "}
              <a href={HOSPITAL_PHONE_HREF} className="text-primary font-semibold hover:underline">
                {HOSPITAL_PHONE_DISPLAY}
              </a>{" "}
              ·{" "}
              <Link
                to="/book"
                onClick={() =>
                  track("book_appointment_click", {
                    button_location: "section",
                    booking_type: "in_clinic",
                  })
                }
                className="text-primary font-semibold hover:underline"
              >
                અપોઇન્ટમેન્ટ બુક કરો
              </Link>{" "}
              ·{" "}
              <Link
                to="/book?mode=online"
                onClick={() =>
                  track("online_consultation_click", {
                    button_location: "section",
                    booking_type: "online",
                  })
                }
                className="text-primary font-semibold hover:underline"
              >
                ઓનલાઈન વિડિયો કન્સલ્ટેશન
              </Link>
            </p>
          </div>

          {/* Gujarati FAQs */}
          <div className="pt-2">
            <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-3">
              વારંવાર પૂછાતા પ્રશ્નો (FAQs)
            </h3>
            <div className="divide-y divide-gray-100">
              {page.faqsGu.map((faq) => (
                <div key={faq.question} className="py-3.5 first:pt-0 last:pb-0">
                  <h4 className="text-sm sm:text-base font-bold text-gray-900 mb-1">
                    {faq.question}
                  </h4>
                  <p className="text-sm text-gray-600 leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Related Services (Links to the other 4 local SEO pages) */}
        <section className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gray-100">
          <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-4">
            Related services
          </h2>
          <div className="grid sm:grid-cols-2 gap-3.5">
            {relatedPages.map((rel) => (
              <a
                key={rel.path}
                href={rel.path}
                className="group p-4 rounded-2xl border border-gray-200 hover:border-primary/40 hover:bg-blue-50/40 transition-all flex items-center justify-between gap-3"
              >
                <div>
                  <div className="font-bold text-sm sm:text-base text-gray-900 group-hover:text-primary transition-colors">
                    {rel.navLabel}
                  </div>
                  <div className="text-xs sm:text-sm text-gray-500 mt-0.5">
                    {rel.shortDesc}
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-primary flex-shrink-0" />
              </a>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
