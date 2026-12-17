import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ServiceHero } from "@/components/servicios/ServiceHero";
import { ServiceCta } from "@/components/servicios/ServiceCta";
import { FaqAccordion } from "@/components/servicios/FaqAccordion";
import { JsonLd } from "@/components/servicios/JsonLd";

export const metadata: Metadata = {
  title: "Perfiles Estructurales de Acero — Ángulos, Canales, Vigas IPR | Aamsa",
  description:
    "Venta de perfiles estructurales: ángulos, canales CPS, vigas IPS e IPR, cuadrados, redondos y soleras de acero. Inventario inmediato en Nuevo León.",
  alternates: {
    canonical: "https://aamsa.com/productos/perfiles-estructurales",
  },
  openGraph: {
    title: "Perfiles Estructurales de Acero — Ángulos, Canales, Vigas IPR | Aamsa",
    description:
      "Venta de perfiles estructurales: ángulos, canales CPS, vigas IPS e IPR, cuadrados, redondos y soleras de acero. Inventario inmediato en Nuevo León.",
    url: "https://aamsa.com/productos/perfiles-estructurales",
    siteName: "Aamsa",
    type: "website",
    locale: "es_MX",
  },
};

const productSchema = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "Perfiles Estructurales de Acero",
  description:
    "Ángulos, canales CPS, vigas IPS e IPR, cuadrados, redondos y soleras de acero en diversas medidas y espesores. Inventario inmediato en Nuevo León.",
  category: "Perfiles de acero",
  brand: { "@type": "Brand", name: "Aamsa" },
  offers: {
    "@type": "Offer",
    availability: "https://schema.org/InStock",
    priceCurrency: "MXN",
    seller: {
      "@type": "Organization",
      name: "Aamsa — Abastecedora de Aceros y Maquilas S.A. de C.V.",
    },
  },
};

const faqItems = [
  {
    question: "¿Qué tipos de perfiles estructurales manejan?",
    answer:
      "Ángulos, canales CPS, vigas IPS e IPR, cuadrados, redondos y soleras de acero en diversas medidas y espesores.",
  },
  {
    question: "¿Qué medidas de vigas IPR tienen?",
    answer:
      'Manejamos vigas IPR desde 6"×4" hasta 44"×16", con diversas opciones de peso y propiedades mecánicas.',
  },
  {
    question: "¿Las piezas se venden por tramo?",
    answer:
      "Sí, el peso por pieza corresponde a tramos de 6.10 metros de longitud estándar.",
  },
  {
    question: "¿Ofrecen servicios de corte para perfiles estructurales?",
    answer:
      "Sí, contamos con corte láser CNC, corte plasma CNC, corte pantógrafo, corte guillotina, doblez CNC y rolado.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqItems.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
};

/* ── Ángulos Estructurales ── */
const angulosEstructurales = [
  // 1/8"
  { espesor: '1/8"', medida: '3/4"', mm: "19.1", kgm: "0.88", kgpza: "5.368", cm2: "1.11", i: "0.37", s: "0.28", r: "0.58", xy: "0.58", rmin: "0.38" },
  { espesor: '1/8"', medida: '1"', mm: "25.4", kgm: "1.19", kgpza: "7.259", cm2: "1.52", i: "0.92", s: "0.51", r: "0.79", xy: "0.76", rmin: "0.48" },
  { espesor: '1/8"', medida: '1 1/4"', mm: "31.8", kgm: "1.50", kgpza: "9.15", cm2: "1.93", i: "1.83", s: "0.80", r: "0.97", xy: "0.89", rmin: "0.60" },
  { espesor: '1/8"', medida: '1 1/2"', mm: "38.1", kgm: "1.83", kgpza: "11.163", cm2: "2.34", i: "3.25", s: "1.18", r: "1.17", xy: "1.07", rmin: "0.73" },
  { espesor: '1/8"', medida: '1 3/4"', mm: "44.5", kgm: "2.14", kgpza: "13.054", cm2: "2.74", i: "5.41", s: "1.64", r: "1.40", xy: "1.22", rmin: "0.86" },
  { espesor: '1/8"', medida: '2"', mm: "50.8", kgm: "2.46", kgpza: "15.006", cm2: "3.10", i: "7.91", s: "2.13", r: "1.60", xy: "1.40", rmin: "0.99" },
  // 5/32"
  { espesor: '5/32"', medida: '1 1/2"', mm: "38.1", kgm: "2.28", kgpza: "13.908", cm2: "2.91", i: "3.95", s: "1.47", r: "1.16", xy: "1.09", rmin: "0.80" },
  { espesor: '5/32"', medida: '2"', mm: "50.8", kgm: "3.09", kgpza: "18.849", cm2: "3.95", i: "9.73", s: "2.71", r: "1.57", xy: "1.40", rmin: "1.05" },
  { espesor: '5/32"', medida: '2 1/2"', mm: "63.5", kgm: "3.92", kgpza: "23.912", cm2: "5.01", i: "19.48", s: "4.34", r: "1.97", xy: "1.70", rmin: "1.24" },
  // 3/16"
  { espesor: '3/16"', medida: '1"', mm: "25.4", kgm: "1.73", kgpza: "10.553", cm2: "2.21", i: "1.24", s: "0.72", r: "0.76", xy: "0.81", rmin: "0.48" },
  { espesor: '3/16"', medida: '1 1/4"', mm: "31.8", kgm: "2.20", kgpza: "13.420", cm2: "2.79", i: "2.54", s: "1.16", r: "0.97", xy: "0.97", rmin: "0.60" },
  { espesor: '3/16"', medida: '1 1/2"', mm: "38.1", kgm: "2.68", kgpza: "16.348", cm2: "3.43", i: "4.58", s: "1.64", r: "1.17", xy: "1.12", rmin: "0.73" },
  { espesor: '3/16"', medida: '1 3/4"', mm: "44.5", kgm: "3.15", kgpza: "19.215", cm2: "4.03", i: "7.49", s: "2.29", r: "1.37", xy: "1.30", rmin: "0.86" },
  { espesor: '3/16"', medida: '2"', mm: "50.8", kgm: "3.63", kgpza: "22.143", cm2: "4.61", i: "11.45", s: "3.11", r: "1.57", xy: "1.45", rmin: "0.99" },
  { espesor: '3/16"', medida: '2 1/2"', mm: "63.5", kgm: "4.61", kgpza: "28.121", cm2: "5.81", i: "22.89", s: "4.92", r: "1.98", xy: "1.75", rmin: "1.24" },
  { espesor: '3/16"', medida: '3"', mm: "76.2", kgm: "5.52", kgpza: "33.672", cm2: "7.03", i: "40.01", s: "7.22", r: "2.39", xy: "2.08", rmin: "1.51" },
  { espesor: '3/16"', medida: '3 1/2"', mm: "88.9", kgm: "6.55", kgpza: "39.955", cm2: "8.36", i: "64.36", s: "9.92", r: "2.78", xy: "2.40", rmin: "1.76" },
  // 1/4"
  { espesor: '1/4"', medida: '1"', mm: "25.40", kgm: "2.22", kgpza: "13.542", cm2: "2.80", i: "1.54", s: "0.92", r: "0.74", xy: "0.86", rmin: "0.48" },
  { espesor: '1/4"', medida: '1 1/4"', mm: "31.80", kgm: "2.86", kgpza: "17.446", cm2: "3.72", i: "3.21", s: "1.49", r: "0.94", xy: "1.02", rmin: "0.60" },
  { espesor: '1/4"', medida: '1 1/2"', mm: "38.10", kgm: "3.48", kgpza: "21.228", cm2: "4.40", i: "5.83", s: "2.20", r: "1.14", xy: "1.19", rmin: "0.73" },
  { espesor: '1/4"', medida: '1 3/4"', mm: "44.50", kgm: "4.12", kgpza: "25.132", cm2: "5.20", i: "9.57", s: "3.11", r: "1.35", xy: "1.65", rmin: "0.86" },
  { espesor: '1/4"', medida: '2"', mm: "50.80", kgm: "4.75", kgpza: "28.975", cm2: "6.06", i: "14.57", s: "4.10", r: "1.55", xy: "1.50", rmin: "0.99" },
  { espesor: '1/4"', medida: '2 1/2"', mm: "63.50", kgm: "6.10", kgpza: "37.210", cm2: "7.68", i: "29.14", s: "6.39", r: "1.96", xy: "1.83", rmin: "1.24" },
  { espesor: '1/4"', medida: '3"', mm: "76.20", kgm: "7.29", kgpza: "44.469", cm2: "9.29", i: "51.60", s: "9.50", r: "2.36", xy: "2.13", rmin: "1.49" },
  { espesor: '1/4"', medida: '3 1/2"', mm: "88.90", kgm: "8.63", kgpza: "52.643", cm2: "10.90", i: "83.66", s: "13.01", r: "2.77", xy: "2.46", rmin: "1.76" },
  { espesor: '1/4"', medida: '4"', mm: "101.60", kgm: "9.82", kgpza: "59.902", cm2: "12.52", i: "124.90", s: "17.20", r: "3.18", xy: "2.77", rmin: "2.00" },
  // 5/16"
  { espesor: '5/16"', medida: '2"', mm: "50.80", kgm: "5.83", kgpza: "35.563", cm2: "7.42", i: "17.46", s: "4.92", r: "1.52", xy: "1.55", rmin: "0.99" },
  { espesor: '5/16"', medida: '2 1/2"', mm: "63.50", kgm: "7.44", kgpza: "45.384", cm2: "9.48", i: "35.38", s: "7.87", r: "1.93", xy: "1.88", rmin: "1.24" },
  { espesor: '5/16"', medida: '3"', mm: "76.20", kgm: "9.08", kgpza: "55.388", cm2: "11.48", i: "62.90", s: "11.60", r: "2.34", xy: "2.21", rmin: "1.47" },
  { espesor: '5/16"', medida: '3 1/2"', mm: "88.90", kgm: "10.71", kgpza: "35.331", cm2: "13.48", i: "101.95", s: "16.00", r: "2.74", xy: "2.51", rmin: "1.75" },
  { espesor: '5/16"', medida: '4"', mm: "101.60", kgm: "12.20", kgpza: "74.420", cm2: "15.48", i: "154.40", s: "21.10", r: "3.15", xy: "2.84", rmin: "2.00" },
  { espesor: '5/16"', medida: '5"', mm: "127.00", kgm: "15.47", kgpza: "94.367", cm2: "19.72", i: "310.91", s: "34.62", r: "3.97", xy: "3.44", rmin: "2.62" },
  // 3/8"
  { espesor: '3/8"', medida: '2"', mm: "50.80", kgm: "6.99", kgpza: "42.639", cm2: "8.77", i: "19.98", s: "5.74", r: "1.50", xy: "1.63", rmin: "0.99" },
  { espesor: '3/8"', medida: '2 1/2"', mm: "63.50", kgm: "8.78", kgpza: "53.558", cm2: "11.16", i: "40.79", s: "9.34", r: "1.91", xy: "1.93", rmin: "1.24" },
  { espesor: '3/8"', medida: '3"', mm: "76.20", kgm: "10.72", kgpza: "65.392", cm2: "13.61", i: "73.30", s: "13.60", r: "2.31", xy: "2.26", rmin: "1.47" },
  { espesor: '3/8"', medida: '3 1/2"', mm: "88.90", kgm: "12.65", kgpza: "77.168", cm2: "16.00", i: "119.46", s: "18.84", r: "2.72", xy: "2.57", rmin: "1.74" },
  { espesor: '3/8"', medida: '4"', mm: "101.60", kgm: "14.58", kgpza: "88.938", cm2: "18.45", i: "181.50", s: "24.90", r: "3.12", xy: "2.89", rmin: "1.98" },
  { espesor: '3/8"', medida: '5"', mm: "127.00", kgm: "18.30", kgpza: "111.630", cm2: "23.29", i: "363.80", s: "39.70", r: "9.36", xy: "3.53", rmin: "2.52" },
  { espesor: '3/8"', medida: '6"', mm: "152.40", kgm: "22.17", kgpza: "135.237", cm2: "28.13", i: "640.60", s: "57.80", r: "4.78", xy: "4.16", rmin: "3.05" },
  // 7/16"
  { espesor: '7/16"', medida: '4"', mm: "101.60", kgm: "16.82", kgpza: "102.602", cm2: "21.35", i: "206.90", s: "28.70", r: "3.12", xy: "2.94", rmin: "1.98" },
  { espesor: '7/16"', medida: '5"', mm: "127.00", kgm: "21.28", kgpza: "129.808", cm2: "26.97", i: "417.10", s: "45.70", r: "3.94", xy: "3.58", rmin: "2.52" },
  { espesor: '7/16"', medida: '6"', mm: "152.40", kgm: "25.60", kgpza: "156.16", cm2: "32.65", i: "735.90", s: "66.70", r: "4.75", xy: "4.22", rmin: "3.02" },
  // 1/2"
  { espesor: '1/2"', medida: '3"', mm: "76.20", kgm: "13.99", kgpza: "82.339", cm2: "17.74", i: "83.40", s: "17.50", r: "2.29", xy: "2.36", rmin: "1.47" },
  { espesor: '1/2"', medida: '3 1/2"', mm: "88.90", kgm: "16.52", kgpza: "10.772", cm2: "20.97", i: "151.51", s: "24.41", r: "2.69", xy: "2.69", rmin: "1.73" },
  { espesor: '1/2"', medida: '4"', mm: "101.60", kgm: "19.05", kgpza: "116.205", cm2: "24.19", i: "231.40", s: "32.30", r: "3.10", xy: "2.99", rmin: "1.98" },
  { espesor: '1/2"', medida: '5"', mm: "127.00", kgm: "24.11", kgpza: "147.071", cm2: "30.65", i: "468.30", s: "51.60", r: "3.91", xy: "3.63", rmin: "2.49" },
  { espesor: '1/2"', medida: '6"', mm: "152.40", kgm: "29.17", kgpza: "177.937", cm2: "37.10", i: "828.70", s: "75.50", r: "4.72", xy: "4.27", rmin: "2.99" },
  // 5/8"
  { espesor: '5/8"', medida: '4"', mm: "101.60", kgm: "23.36", kgpza: "142.496", cm2: "35.10", i: "318.80", s: "46.00", r: "3.05", xy: "3.12", rmin: "1.98" },
  { espesor: '5/8"', medida: '6"', mm: "152.40", kgm: "36.01", kgpza: "216.661", cm2: "45.87", i: "1005.60", s: "92.80", r: "4.67", xy: "4.39", rmin: "2.99" },
  // 3/4"
  { espesor: '3/4"', medida: '6"', mm: "152.40", kgm: "42.71", kgpza: "260.531", cm2: "54.45", i: "1171.70", s: "109.10", r: "4.65", xy: "4.52", rmin: "2.98" },
];

/* ── Canales CPS ── */
const canalesCPS = [
  { peralte: '3"L', mm: "76.20", patin: "35.81", kgm: "5.21", kgpza: "63.56", cm2: "6.68", alma: "3.17", patinE: "6.45", sxx: "16.31", ixx: "62.27", rxx: "3.06", syy: "2.87", iyy: "7.03", ryy: "1.03", x: "1.04" },
  { peralte: '3"', mm: "76.20", patin: "35.81", kgm: "6.10", kgpza: "74.42", cm2: "7.68", alma: "4.32", patinE: "6.93", sxx: "17.90", ixx: "68.10", rxx: "2.97", syy: "3.40", iyy: "8.30", ryy: "1.04", x: "1.12" },
  { peralte: '4"L', mm: "101.60", patin: "40.23", kgm: "6.70", kgpza: "81.74", cm2: "8.54", alma: "4.42", patinE: "5.59", sxx: "25.20", ixx: "128.12", rxx: "3.89", syy: "2.98", iyy: "9.53", ryy: "1.06", x: "0.92" },
  { peralte: '4"', mm: "101.60", patin: "40.23", kgm: "8.04", kgpza: "98.08", cm2: "10.00", alma: "4.67", patinE: "7.52", sxx: "31.10", ixx: "157.90", rxx: "3.97", syy: "4.70", iyy: "13.30", ryy: "1.15", x: "1.17" },
  { peralte: '6"L', mm: "152.20", patin: "48.77", kgm: "12.20", kgpza: "148.84", cm2: "15.35", alma: "5.08", patinE: "8.71", sxx: "71.00", ixx: "541.00", rxx: "5.94", syy: "8.20", iyy: "29.10", ryy: "1.38", x: "1.32" },
  { peralte: '6"SP', mm: "152.20", patin: "51.66", kgm: "15.62", kgpza: "190.56", cm2: "19.81", alma: "7.98", patinE: "8.71", sxx: "82.50", ixx: "628.50", rxx: "5.64", syy: "9.34", iyy: "36.21", ryy: "1.35", x: "1.27" },
  { peralte: '6"P', mm: "152.20", patin: "54.79", kgm: "19.34", kgpza: "235.94", cm2: "24.71", alma: "11.10", patinE: "8.71", sxx: "95.00", ixx: "724.20", rxx: "5.41", syy: "10.52", iyy: "43.70", ryy: "1.33", x: "1.31" },
  { peralte: '8"L', mm: "203.20", patin: "57.40", kgm: "17.11", kgpza: "208.74", cm2: "21.81", alma: "5.60", patinE: "9.91", sxx: "133.40", ixx: "1356.90", rxx: "7.90", syy: "12.80", iyy: "54.94", ryy: "1.59", x: "1.45" },
  { peralte: '8"SP', mm: "203.20", patin: "59.51", kgm: "20.46", kgpza: "249.61", cm2: "26.06", alma: "7.70", patinE: "9.91", sxx: "148.00", ixx: "1502.60", rxx: "7.59", syy: "13.99", iyy: "63.68", ryy: "1.56", x: "1.40" },
  { peralte: '8"P', mm: "203.20", patin: "64.19", kgm: "27.90", kgpza: "340.38", cm2: "35.55", alma: "12.37", patinE: "9.91", sxx: "180.30", ixx: "1831.40", rxx: "7.16", syy: "16.55", iyy: "82.41", ryy: "1.52", x: "1.44" },
  { peralte: '10" (1)', mm: "254.00", patin: "66.04", kgm: "22.80", kgpza: "278.16", cm2: "28.97", alma: "6.10", patinE: "11.07", sxx: "221.20", ixx: "2805.40", rxx: "9.83", syy: "19.01", iyy: "94.90", ryy: "1.81", x: "1.61" },
  { peralte: '10" (2)', mm: "254.00", patin: "69.57", kgm: "29.80", kgpza: "363.56", cm2: "37.94", alma: "9.63", patinE: "11.07", sxx: "258.90", ixx: "3284.10", rxx: "9.30", syy: "21.63", iyy: "116.96", ryy: "1.76", x: "1.54" },
  { peralte: '10" (3)', mm: "254.00", patin: "73.30", kgm: "37.20", kgpza: "453.84", cm2: "47.42", alma: "13.36", patinE: "11.07", sxx: "298.20", ixx: "3796.00", rxx: "8.94", syy: "24.25", iyy: "139.85", ryy: "1.72", x: "1.57" },
  { peralte: '10" (4)', mm: "254.00", patin: "77.04", kgm: "44.70", kgpza: "545.34", cm2: "56.90", alma: "17.09", patinE: "11.07", sxx: "339.20", ixx: "4287.20", rxx: "8.69", syy: "27.04", iyy: "164.00", ryy: "1.70", x: "1.65" },
  { peralte: '12" (1)', mm: "304.80", patin: "74.73", kgm: "30.80", kgpza: "375.76", cm2: "39.29", alma: "7.16", patinE: "12.72", sxx: "352.30", ixx: "5369.40", rxx: "11.71", syy: "28.35", iyy: "161.50", ryy: "2.03", x: "1.77" },
  { peralte: '12" (2)', mm: "304.80", patin: "77.39", kgm: "37.20", kgpza: "453.84", cm2: "47.42", alma: "9.83", patinE: "12.72", sxx: "394.90", ixx: "5993.70", rxx: "11.25", syy: "30.81", iyy: "186.06", ryy: "1.98", x: "1.71" },
  { peralte: '12" (3)', mm: "304.80", patin: "80.52", kgm: "44.70", kgpza: "545.34", cm2: "56.90", alma: "12.95", patinE: "12.72", sxx: "442.50", ixx: "6742.90", rxx: "10.90", syy: "33.76", iyy: "213.94", ryy: "1.94", x: "1.70" },
];

/* ── Cuadrados ── */
const cuadrados = [
  { medida: '3/8"', mm: "9.5", kgm: "0.712", kgpza: "4.34", pulg2: "0.14", mm2: "90.73" },
  { medida: '1/2"', mm: "12.7", kgm: "1.266", kgpza: "7.72", pulg2: "0.25", mm2: "161.29" },
  { medida: '5/8"', mm: "15.9", kgm: "1.978", kgpza: "12.1", pulg2: "0.39", mm2: "252.02" },
  { medida: '3/4"', mm: "19.1", kgm: "2.848", kgpza: "17.4", pulg2: "0.56", mm2: "362.90" },
  { medida: '1"', mm: "25.4", kgm: "5.060", kgpza: "30.9", pulg2: "1.00", mm2: "645.16" },
  { medida: '1 1/4"', mm: "31.8", kgm: "7.906", kgpza: "48.2", pulg2: "1.56", mm2: "1,008.06" },
  { medida: '1 1/2"', mm: "38.1", kgm: "11.395", kgpza: "69.5", pulg2: "2.25", mm2: "1,451.61" },
  { medida: '2"', mm: "50.8", kgm: "20.240", kgpza: "123.5", pulg2: "4.00", mm2: "2,580.64" },
  { medida: '2 1/2"', mm: "63.5", kgm: "31.620", kgpza: "192.9", pulg2: "6.25", mm2: "4,032.25" },
  { medida: '3"', mm: "76.2", kgm: "45.530", kgpza: "277.7", pulg2: "9.00", mm2: "5,806.44" },
];

/* ── Redondos ── */
const redondos = [
  { medida: '3/8"', mm: "9.5", kgm: "0.559", kgpza: "3.41", pulg2: "0.11", mm2: "71.26" },
  { medida: '7/16"', mm: "11.1", kgm: "0.761", kgpza: "4.64", pulg2: "0.15", mm2: "97.21" },
  { medida: '1/2"', mm: "12.7", kgm: "0.994", kgpza: "6.063", pulg2: "0.20", mm2: "126.68" },
  { medida: '9/16"', mm: "14.3", kgm: "1.257", kgpza: "7.668", pulg2: "0.25", mm2: "160.05" },
  { medida: '5/8"', mm: "15.9", kgm: "1.552", kgpza: "9.467", pulg2: "0.31", mm2: "197.93" },
  { medida: '11/16"', mm: "17.5", kgm: "1.878", kgpza: "11.456", pulg2: "0.37", mm2: "239.84" },
  { medida: '3/4"', mm: "19.1", kgm: "2.235", kgpza: "13.634", pulg2: "0.44", mm2: "285.02" },
  { medida: '13/16"', mm: "20.6", kgm: "2.624", kgpza: "16.006", pulg2: "0.52", mm2: "334.10" },
  { medida: '7/8"', mm: "22.2", kgm: "3.042", kgpza: "18.556", pulg2: "0.60", mm2: "387.95" },
  { medida: '15/16"', mm: "23.8", kgm: "3.493", kgpza: "21.307", pulg2: "0.69", mm2: "445.82" },
  { medida: '1"', mm: "25.4", kgm: "3.974", kgpza: "24.241", pulg2: "0.79", mm2: "506.71" },
  { medida: '1 1/16"', mm: "27.0", kgm: "4.486", kgpza: "27.365", pulg2: "0.89", mm2: "571.50" },
  { medida: '1 1/8"', mm: "28.6", kgm: "5.029", kgpza: "30.677", pulg2: "0.99", mm2: "641.3" },
  { medida: '1 3/16"', mm: "30.2", kgm: "5.605", kgpza: "34.191", pulg2: "1.11", mm2: "715.13" },
  { medida: '1 1/4"', mm: "31.8", kgm: "6.211", kgpza: "37.887", pulg2: "1.23", mm2: "791.73" },
  { medida: '1 5/16"', mm: "33.3", kgm: "6.846", kgpza: "41.761", pulg2: "1.35", mm2: "872.23" },
  { medida: '1 3/8"', mm: "34.9", kgm: "7.47", kgpza: "45.567", pulg2: "1.48", mm2: "958.00" },
  { medida: '1 1/2"', mm: "38.1", kgm: "8.942", kgpza: "54.546", pulg2: "1.77", mm2: "1,140.09" },
  { medida: '1 9/16"', mm: "39.7", kgm: "9.704", kgpza: "59.194", pulg2: "1.92", mm2: "1,236.30" },
  { medida: '1 3/4"', mm: "44.5", kgm: "12.17", kgpza: "74.237", pulg2: "2.41", mm2: "1,551.80" },
  { medida: '1 13/16"', mm: "46.0", kgm: "13.06", kgpza: "79.666", pulg2: "2.58", mm2: "1,663.71" },
  { medida: '2"', mm: "50.8", kgm: "15.9", kgpza: "96.99", pulg2: "3.14", mm2: "2,026.83" },
  { medida: '2 1/8"', mm: "54.0", kgm: "17.95", kgpza: "109.495", pulg2: "3.55", mm2: "2,288.11" },
  { medida: '2 1/4"', mm: "57.2", kgm: "20.12", kgpza: "122.732", pulg2: "3.98", mm2: "2,565.21" },
  { medida: '2 1/2"', mm: "63.5", kgm: "24.84", kgpza: "151.524", pulg2: "4.91", mm2: "3,166.93" },
];

/* ── Soleras ── */
const soleras = [
  // 1/8"
  { espesor: '1/8"', espMm: "3.175", ancho: '1/2"', anchoMm: "12.7", kgm: "0.317", kgpza: "1.93", pulg2: "0.063", mm2: "40.3" },
  { espesor: '1/8"', espMm: "3.175", ancho: '3/4"', anchoMm: "19.1", kgm: "0.476", kgpza: "2.90", pulg2: "0.094", mm2: "60.6" },
  { espesor: '1/8"', espMm: "3.175", ancho: '1"', anchoMm: "25.4", kgm: "0.633", kgpza: "3.86", pulg2: "0.125", mm2: "80.6" },
  { espesor: '1/8"', espMm: "3.175", ancho: '1 1/4"', anchoMm: "31.7", kgm: "0.790", kgpza: "4.82", pulg2: "0.156", mm2: "100.6" },
  { espesor: '1/8"', espMm: "3.175", ancho: '1 1/2"', anchoMm: "38.1", kgm: "0.950", kgpza: "5.79", pulg2: "0.188", mm2: "121.0" },
  { espesor: '1/8"', espMm: "3.175", ancho: '2"', anchoMm: "50.8", kgm: "1.266", kgpza: "7.72", pulg2: "0.250", mm2: "161.3" },
  { espesor: '1/8"', espMm: "3.175", ancho: '2 1/2"', anchoMm: "63.5", kgm: "1.583", kgpza: "9.65", pulg2: "0.313", mm2: "201.6" },
  { espesor: '1/8"', espMm: "3.175", ancho: '3"', anchoMm: "76.2", kgm: "1.899", kgpza: "11.59", pulg2: "0.375", mm2: "241.9" },
  // 3/16"
  { espesor: '3/16"', espMm: "4.775", ancho: '1/2"', anchoMm: "12.7", kgm: "0.476", kgpza: "2.90", pulg2: "0.094", mm2: "60.6" },
  { espesor: '3/16"', espMm: "4.775", ancho: '3/4"', anchoMm: "19.1", kgm: "0.716", kgpza: "4.37", pulg2: "0.141", mm2: "91.2" },
  { espesor: '3/16"', espMm: "4.775", ancho: '1"', anchoMm: "25.4", kgm: "0.952", kgpza: "5.81", pulg2: "0.188", mm2: "121.3" },
  { espesor: '3/16"', espMm: "4.775", ancho: '1 1/4"', anchoMm: "31.7", kgm: "1.188", kgpza: "7.25", pulg2: "0.235", mm2: "151.4" },
  { espesor: '3/16"', espMm: "4.775", ancho: '1 1/2"', anchoMm: "38.1", kgm: "1.428", kgpza: "8.71", pulg2: "0.282", mm2: "181.9" },
  { espesor: '3/16"', espMm: "4.775", ancho: '2"', anchoMm: "50.8", kgm: "1.904", kgpza: "11.61", pulg2: "0.376", mm2: "242.6" },
  { espesor: '3/16"', espMm: "4.775", ancho: '2 1/2"', anchoMm: "63.5", kgm: "2.380", kgpza: "14.52", pulg2: "0.470", mm2: "303.2" },
  { espesor: '3/16"', espMm: "4.775", ancho: '3"', anchoMm: "76.2", kgm: "2.856", kgpza: "17.42", pulg2: "0.564", mm2: "363.9" },
  { espesor: '3/16"', espMm: "4.775", ancho: '4"', anchoMm: "101.6", kgm: "3.808", kgpza: "23.23", pulg2: "0.752", mm2: "485.1" },
  { espesor: '3/16"', espMm: "4.775", ancho: '5"', anchoMm: "127.0", kgm: "4.760", kgpza: "29.04", pulg2: "0.940", mm2: "606.4" },
  { espesor: '3/16"', espMm: "4.775", ancho: '6"', anchoMm: "152.4", kgm: "5.712", kgpza: "34.84", pulg2: "1.128", mm2: "727.7" },
  // 1/4"
  { espesor: '1/4"', espMm: "6.35", ancho: '1/2"', anchoMm: "12.7", kgm: "0.633", kgpza: "3.86", pulg2: "0.125", mm2: "80.6" },
  { espesor: '1/4"', espMm: "6.35", ancho: '3/4"', anchoMm: "19.1", kgm: "0.952", kgpza: "5.81", pulg2: "0.188", mm2: "121.3" },
  { espesor: '1/4"', espMm: "6.35", ancho: '1"', anchoMm: "25.4", kgm: "1.266", kgpza: "7.72", pulg2: "0.250", mm2: "161.3" },
  { espesor: '1/4"', espMm: "6.35", ancho: '1 1/4"', anchoMm: "31.7", kgm: "1.580", kgpza: "9.64", pulg2: "0.312", mm2: "201.3" },
  { espesor: '1/4"', espMm: "6.35", ancho: '1 1/2"', anchoMm: "38.1", kgm: "1.899", kgpza: "11.58", pulg2: "0.375", mm2: "241.9" },
  { espesor: '1/4"', espMm: "6.35", ancho: '2"', anchoMm: "50.8", kgm: "2.532", kgpza: "15.45", pulg2: "0.500", mm2: "322.6" },
  { espesor: '1/4"', espMm: "6.35", ancho: '2 1/2"', anchoMm: "63.5", kgm: "3.165", kgpza: "19.31", pulg2: "0.625", mm2: "403.2" },
  { espesor: '1/4"', espMm: "6.35", ancho: '3"', anchoMm: "76.2", kgm: "3.798", kgpza: "23.17", pulg2: "0.750", mm2: "483.9" },
  { espesor: '1/4"', espMm: "6.35", ancho: '4"', anchoMm: "101.6", kgm: "5.065", kgpza: "30.90", pulg2: "1.000", mm2: "645.2" },
  { espesor: '1/4"', espMm: "6.35", ancho: '5"', anchoMm: "127.0", kgm: "6.331", kgpza: "38.62", pulg2: "1.250", mm2: "806.5" },
  { espesor: '1/4"', espMm: "6.35", ancho: '6"', anchoMm: "152.4", kgm: "7.597", kgpza: "46.34", pulg2: "1.500", mm2: "967.7" },
  { espesor: '1/4"', espMm: "6.35", ancho: '8"', anchoMm: "203.2", kgm: "10.130", kgpza: "61.79", pulg2: "2.000", mm2: "1290.3" },
  { espesor: '1/4"', espMm: "6.35", ancho: '10"', anchoMm: "254.0", kgm: "12.662", kgpza: "77.24", pulg2: "2.500", mm2: "1612.9" },
  // 5/16"
  { espesor: '5/16"', espMm: "7.95", ancho: '1 1/2"', anchoMm: "38.1", kgm: "2.378", kgpza: "14.51", pulg2: "0.469", mm2: "302.9" },
  { espesor: '5/16"', espMm: "7.95", ancho: '2"', anchoMm: "50.8", kgm: "3.170", kgpza: "19.34", pulg2: "0.626", mm2: "403.9" },
  { espesor: '5/16"', espMm: "7.95", ancho: '2 1/2"', anchoMm: "63.5", kgm: "3.963", kgpza: "24.17", pulg2: "0.782", mm2: "504.8" },
  { espesor: '5/16"', espMm: "7.95", ancho: '3"', anchoMm: "76.2", kgm: "4.756", kgpza: "29.01", pulg2: "0.939", mm2: "605.8" },
  { espesor: '5/16"', espMm: "7.95", ancho: '4"', anchoMm: "101.6", kgm: "6.341", kgpza: "38.68", pulg2: "1.252", mm2: "807.7" },
  { espesor: '5/16"', espMm: "7.95", ancho: '5"', anchoMm: "127.0", kgm: "7.926", kgpza: "48.35", pulg2: "1.565", mm2: "1009.7" },
  { espesor: '5/16"', espMm: "7.95", ancho: '6"', anchoMm: "152.4", kgm: "9.511", kgpza: "58.02", pulg2: "1.878", mm2: "1211.6" },
  { espesor: '5/16"', espMm: "7.95", ancho: '8"', anchoMm: "203.2", kgm: "12.682", kgpza: "77.36", pulg2: "2.504", mm2: "1615.4" },
  { espesor: '5/16"', espMm: "7.95", ancho: '10"', anchoMm: "254.0", kgm: "15.852", kgpza: "96.70", pulg2: "3.130", mm2: "2019.3" },
  // 3/8"
  { espesor: '3/8"', espMm: "9.525", ancho: '1 1/2"', anchoMm: "38.1", kgm: "2.849", kgpza: "17.38", pulg2: "0.563", mm2: "362.90" },
  { espesor: '3/8"', espMm: "9.525", ancho: '2"', anchoMm: "50.8", kgm: "3.798", kgpza: "23.17", pulg2: "0.750", mm2: "483.87" },
  { espesor: '3/8"', espMm: "9.525", ancho: '2 1/2"', anchoMm: "63.5", kgm: "4.748", kgpza: "28.96", pulg2: "0.938", mm2: "604.84" },
  { espesor: '3/8"', espMm: "9.525", ancho: '3"', anchoMm: "76.2", kgm: "5.698", kgpza: "34.76", pulg2: "1.125", mm2: "725.81" },
  { espesor: '3/8"', espMm: "9.525", ancho: '4"', anchoMm: "101.6", kgm: "7.597", kgpza: "46.34", pulg2: "1.500", mm2: "967.74" },
  { espesor: '3/8"', espMm: "9.525", ancho: '5"', anchoMm: "127.0", kgm: "9.496", kgpza: "57.93", pulg2: "1.875", mm2: "1209.68" },
  { espesor: '3/8"', espMm: "9.525", ancho: '6"', anchoMm: "152.4", kgm: "11.395", kgpza: "69.51", pulg2: "2.250", mm2: "1451.61" },
  // 1/2"
  { espesor: '1/2"', espMm: "12.7", ancho: '1 1/2"', anchoMm: "38.1", kgm: "3.798", kgpza: "23.17", pulg2: "0.750", mm2: "483.87" },
  { espesor: '1/2"', espMm: "12.7", ancho: '2"', anchoMm: "50.8", kgm: "5.065", kgpza: "30.90", pulg2: "1.000", mm2: "645.16" },
  { espesor: '1/2"', espMm: "12.7", ancho: '2 1/2"', anchoMm: "63.5", kgm: "6.331", kgpza: "38.62", pulg2: "1.250", mm2: "806.45" },
  { espesor: '1/2"', espMm: "12.7", ancho: '3"', anchoMm: "76.2", kgm: "7.597", kgpza: "46.34", pulg2: "1.500", mm2: "967.74" },
  { espesor: '1/2"', espMm: "12.7", ancho: '4"', anchoMm: "101.6", kgm: "10.129", kgpza: "61.79", pulg2: "2.000", mm2: "1290.32" },
  { espesor: '1/2"', espMm: "12.7", ancho: '5"', anchoMm: "127.0", kgm: "12.661", kgpza: "77.23", pulg2: "2.500", mm2: "1612.90" },
  { espesor: '1/2"', espMm: "12.7", ancho: '6"', anchoMm: "152.4", kgm: "15.194", kgpza: "92.68", pulg2: "3.000", mm2: "1935.48" },
  { espesor: '1/2"', espMm: "12.7", ancho: '8"', anchoMm: "203.2", kgm: "20.258", kgpza: "123.57", pulg2: "4.000", mm2: "2580.64" },
  { espesor: '1/2"', espMm: "12.7", ancho: '10"', anchoMm: "254.0", kgm: "25.322", kgpza: "154.46", pulg2: "5.000", mm2: "3225.80" },
  // 5/8"
  { espesor: '5/8"', espMm: "15.875", ancho: '1 1/2"', anchoMm: "38.1", kgm: "4.748", kgpza: "28.96", pulg2: "0.938", mm2: "604.84" },
  { espesor: '5/8"', espMm: "15.875", ancho: '2"', anchoMm: "50.8", kgm: "6.331", kgpza: "38.62", pulg2: "1.250", mm2: "806.45" },
  { espesor: '5/8"', espMm: "15.875", ancho: '2 1/2"', anchoMm: "63.5", kgm: "7.913", kgpza: "48.27", pulg2: "1.563", mm2: "1008.06" },
  { espesor: '5/8"', espMm: "15.875", ancho: '3"', anchoMm: "76.2", kgm: "9.496", kgpza: "57.93", pulg2: "1.875", mm2: "1209.68" },
  { espesor: '5/8"', espMm: "15.875", ancho: '4"', anchoMm: "101.6", kgm: "12.661", kgpza: "77.23", pulg2: "2.500", mm2: "1612.90" },
  { espesor: '5/8"', espMm: "15.875", ancho: '5"', anchoMm: "127.0", kgm: "15.827", kgpza: "96.54", pulg2: "3.125", mm2: "2016.13" },
  { espesor: '5/8"', espMm: "15.875", ancho: '6"', anchoMm: "152.4", kgm: "18.992", kgpza: "115.85", pulg2: "3.750", mm2: "2419.35" },
  { espesor: '5/8"', espMm: "15.875", ancho: '8"', anchoMm: "203.2", kgm: "25.322", kgpza: "154.46", pulg2: "5.000", mm2: "3225.80" },
  { espesor: '5/8"', espMm: "15.875", ancho: '10"', anchoMm: "254.0", kgm: "31.654", kgpza: "193.09", pulg2: "6.250", mm2: "4032.25" },
  // 3/4"
  { espesor: '3/4"', espMm: "19.05", ancho: '1 1/2"', anchoMm: "38.1", kgm: "5.698", kgpza: "34.76", pulg2: "1.125", mm2: "725.81" },
  { espesor: '3/4"', espMm: "19.05", ancho: '2"', anchoMm: "50.8", kgm: "7.597", kgpza: "46.34", pulg2: "1.500", mm2: "967.74" },
  { espesor: '3/4"', espMm: "19.05", ancho: '2 1/2"', anchoMm: "63.5", kgm: "9.496", kgpza: "57.93", pulg2: "1.875", mm2: "1209.68" },
  { espesor: '3/4"', espMm: "19.05", ancho: '3"', anchoMm: "76.2", kgm: "11.395", kgpza: "69.51", pulg2: "2.250", mm2: "1451.61" },
  { espesor: '3/4"', espMm: "19.05", ancho: '4"', anchoMm: "101.6", kgm: "15.194", kgpza: "92.68", pulg2: "3.000", mm2: "1935.48" },
  { espesor: '3/4"', espMm: "19.05", ancho: '5"', anchoMm: "127.0", kgm: "18.992", kgpza: "115.85", pulg2: "3.750", mm2: "2419.35" },
  { espesor: '3/4"', espMm: "19.05", ancho: '6"', anchoMm: "152.4", kgm: "22.790", kgpza: "139.02", pulg2: "4.500", mm2: "2903.22" },
  { espesor: '3/4"', espMm: "19.05", ancho: '8"', anchoMm: "203.2", kgm: "30.388", kgpza: "185.37", pulg2: "6.000", mm2: "3870.96" },
  { espesor: '3/4"', espMm: "19.05", ancho: '10"', anchoMm: "254.0", kgm: "37.984", kgpza: "231.70", pulg2: "7.500", mm2: "4838.70" },
  // 1"
  { espesor: '1"', espMm: "25.4", ancho: '2"', anchoMm: "50.8", kgm: "10.129", kgpza: "61.79", pulg2: "2.000", mm2: "1290.32" },
  { espesor: '1"', espMm: "25.4", ancho: '3"', anchoMm: "76.2", kgm: "15.194", kgpza: "92.68", pulg2: "3.000", mm2: "1935.48" },
  { espesor: '1"', espMm: "25.4", ancho: '4"', anchoMm: "101.6", kgm: "20.258", kgpza: "123.57", pulg2: "4.000", mm2: "2580.64" },
  { espesor: '1"', espMm: "25.4", ancho: '5"', anchoMm: "127.0", kgm: "25.323", kgpza: "154.47", pulg2: "5.000", mm2: "3225.80" },
  { espesor: '1"', espMm: "25.4", ancho: '6"', anchoMm: "152.4", kgm: "30.387", kgpza: "185.36", pulg2: "6.000", mm2: "3870.96" },
  { espesor: '1"', espMm: "25.4", ancho: '8"', anchoMm: "203.2", kgm: "40.516", kgpza: "247.15", pulg2: "8.000", mm2: "5161.28" },
  { espesor: '1"', espMm: "25.4", ancho: '10"', anchoMm: "254.0", kgm: "50.646", kgpza: "308.94", pulg2: "10.000", mm2: "6451.60" },
];

/* ── Vigas IPS ── */
const vigasIPS = [
  { peralte: '3"', kgm: "8.48", cm2: "10.52", peralteMm: "76.20", alma: "4.32", patinAncho: "59.00", patinEspesor: "6.60", ixx: "103.3", sxx: "27.10", rxx: "3.12", iyy: "19.10", syy: "6.50", ryy: "1.35" },
  { peralte: '4"', kgm: "11.46", cm2: "14.26", peralteMm: "101.60", alma: "4.90", patinAncho: "67.64", patinEspesor: "7.44", ixx: "248.3", sxx: "48.90", rxx: "4.17", iyy: "32.10", syy: "9.50", ryy: "1.50" },
  { peralte: '5"', kgm: "14.88", cm2: "18.52", peralteMm: "127.00", alma: "5.44", patinAncho: "76.30", patinEspesor: "8.28", ixx: "503.3", sxx: "79.30", rxx: "5.21", iyy: "51.20", syy: "13.40", ryy: "1.65" },
  { peralte: '6"', kgm: "18.60", cm2: "23.29", peralteMm: "152.40", alma: "5.89", patinAncho: "84.63", patinEspesor: "9.12", ixx: "906.8", sxx: "119.00", rxx: "6.25", iyy: "77.00", syy: "18.20", ryy: "1.83" },
  { peralte: '8"', kgm: "27.38", cm2: "34.90", peralteMm: "203.20", alma: "6.88", patinAncho: "101.62", patinEspesor: "10.82", ixx: "2397.5", sxx: "235.97", rxx: "8.28", iyy: "155.25", syy: "30.48", ryy: "2.11" },
];

/* ── IPR — Perfil I Rectangular (IR) ── */
const vigasIPR = [
  // 6"x4"
  { desc: '6"x4"', lb: "9", kgm: "13.4", area: "17.29", d: "150", tw: "4.32", bf: "100", tf: "5.5", ixx: "683", sxx: "91", rxx: "6.3", iyy: "91", syy: "18", ryy: "2.3" },
  { desc: '6"x4"', lb: "12", kgm: "17.9", area: "22.90", d: "153", tw: "5.84", bf: "102", tf: "7.1", ixx: "920", sxx: "120", rxx: "6.3", iyy: "124", syy: "25", ryy: "2.3" },
  { desc: '6"x4"', lb: "16", kgm: "23.8", area: "30.58", d: "160", tw: "6.60", bf: "102", tf: "10.3", ixx: "1336", sxx: "167", rxx: "6.6", iyy: "184", syy: "36", ryy: "2.5" },
  // 6"x6"
  { desc: '6"x6"', lb: "15", kgm: "22.3", area: "28.58", d: "152", tw: "5.84", bf: "152", tf: "6.6", ixx: "1220", sxx: "160", rxx: "6.6", iyy: "388", syy: "51", ryy: "3.7" },
  { desc: '6"x6"', lb: "20", kgm: "29.8", area: "37.87", d: "157", tw: "6.60", bf: "153", tf: "9.3", ixx: "1727", sxx: "220", rxx: "6.8", iyy: "554", syy: "72", ryy: "3.8" },
  { desc: '6"x6"', lb: "25", kgm: "37.2", area: "47.35", d: "162", tw: "8.13", bf: "154", tf: "11.6", ixx: "2231", sxx: "275", rxx: "6.9", iyy: "712", syy: "92", ryy: "3.9" },
  // 8"x4"
  { desc: '8"x4"', lb: "10", kgm: "14.9", area: "19.10", d: "200", tw: "4.32", bf: "100", tf: "5.2", ixx: "1282", sxx: "128", rxx: "8.2", iyy: "87", syy: "17", ryy: "2.1" },
  { desc: '8"x4"', lb: "13", kgm: "19.3", area: "24.77", d: "203", tw: "5.84", bf: "102", tf: "6.5", ixx: "1648", sxx: "162", rxx: "8.2", iyy: "114", syy: "22", ryy: "2.1" },
  { desc: '8"x4"', lb: "15", kgm: "22.3", area: "28.65", d: "206", tw: "6.22", bf: "102", tf: "8.0", ixx: "1998", sxx: "193", rxx: "8.4", iyy: "142", syy: "28", ryy: "2.2" },
  // 8"x5 1/4"
  { desc: '8"x5\u00BC"', lb: "18", kgm: "26.8", area: "33.94", d: "207", tw: "5.84", bf: "133", tf: "8.4", ixx: "2576", sxx: "249", rxx: "8.7", iyy: "332", syy: "50", ryy: "3.1" },
  { desc: '8"x5\u00BC"', lb: "21", kgm: "31.3", area: "39.74", d: "210", tw: "6.35", bf: "134", tf: "10.2", ixx: "3134", sxx: "298", rxx: "8.9", iyy: "407", syy: "61", ryy: "3.2" },
  // 8"x6 1/2"
  { desc: '8"x6\u00BD"', lb: "24", kgm: "35.7", area: "45.68", d: "201", tw: "6.22", bf: "165", tf: "10.2", ixx: "3442", sxx: "342", rxx: "8.7", iyy: "762", syy: "92", ryy: "4.1" },
  { desc: '8"x6\u00BD"', lb: "28", kgm: "41.7", area: "53.23", d: "205", tw: "7.24", bf: "166", tf: "11.8", ixx: "4079", sxx: "398", rxx: "8.8", iyy: "903", syy: "109", ryy: "4.1" },
  // 8"x8"
  { desc: '8"x8"', lb: "31", kgm: "46.1", area: "58.90", d: "203", tw: "7.24", bf: "203", tf: "11.0", ixx: "4579", sxx: "451", rxx: "8.8", iyy: "1544", syy: "152", ryy: "5.1" },
  { desc: '8"x8"', lb: "35", kgm: "52.1", area: "66.45", d: "206", tw: "7.87", bf: "204", tf: "12.6", ixx: "5286", sxx: "511", rxx: "8.9", iyy: "1773", syy: "174", ryy: "5.2" },
  { desc: '8"x8"', lb: "40", kgm: "59.5", area: "75.48", d: "210", tw: "9.14", bf: "205", tf: "14.2", ixx: "6077", sxx: "582", rxx: "9.0", iyy: "2044", syy: "200", ryy: "5.2" },
  { desc: '8"x8"', lb: "48", kgm: "71.4", area: "90.97", d: "216", tw: "10.16", bf: "206", tf: "17.4", ixx: "7659", sxx: "708", rxx: "9.2", iyy: "2535", syy: "246", ryy: "5.3" },
  { desc: '8"x8"', lb: "58", kgm: "86.3", area: "110.32", d: "222", tw: "12.95", bf: "209", tf: "20.6", ixx: "9490", sxx: "852", rxx: "9.3", iyy: "3126", syy: "300", ryy: "5.3" },
  { desc: '8"x8"', lb: "67", kgm: "99.7", area: "127.10", d: "229", tw: "14.48", bf: "210", tf: "23.7", ixx: "11321", sxx: "990", rxx: "9.4", iyy: "3688", syy: "351", ryy: "5.4" },
  // 10"x4"
  { desc: '10"x4"', lb: "12", kgm: "17.9", area: "22.84", d: "251", tw: "4.83", bf: "101", tf: "5.3", ixx: "2239", sxx: "179", rxx: "9.9", iyy: "91", syy: "18", ryy: "2.0" },
  { desc: '10"x4"', lb: "15", kgm: "22.3", area: "28.45", d: "254", tw: "5.84", bf: "102", tf: "6.9", ixx: "2868", sxx: "226", rxx: "10.0", iyy: "120", syy: "24", ryy: "2.1" },
  { desc: '10"x4"', lb: "17", kgm: "25.3", area: "32.19", d: "257", tw: "6.10", bf: "102", tf: "8.4", ixx: "3409", sxx: "265", rxx: "10.3", iyy: "148", syy: "29", ryy: "2.1" },
  { desc: '10"x4"', lb: "19", kgm: "28.3", area: "36.26", d: "260", tw: "6.35", bf: "102", tf: "10.0", ixx: "4008", sxx: "308", rxx: "10.5", iyy: "179", syy: "35", ryy: "2.2" },
  // 10"x5 3/4"
  { desc: '10"x5\u00BE"', lb: "22", kgm: "32.7", area: "41.87", d: "258", tw: "6.10", bf: "146", tf: "9.1", ixx: "4912", sxx: "380", rxx: "10.8", iyy: "475", syy: "65", ryy: "3.4" },
  { desc: '10"x5\u00BE"', lb: "26", kgm: "38.7", area: "49.10", d: "262", tw: "6.60", bf: "147", tf: "11.2", ixx: "5994", sxx: "457", rxx: "11.0", iyy: "587", syy: "80", ryy: "3.5" },
  { desc: '10"x5\u00BE"', lb: "30", kgm: "44.6", area: "57.03", d: "266", tw: "7.62", bf: "148", tf: "13.0", ixx: "7076", sxx: "531", rxx: "11.1", iyy: "695", syy: "94", ryy: "3.5" },
  // 10"x8"
  { desc: '10"x8"', lb: "33", kgm: "49.1", area: "62.65", d: "247", tw: "7.37", bf: "202", tf: "11.0", ixx: "7118", sxx: "574", rxx: "10.6", iyy: "1523", syy: "151", ryy: "4.9" },
  { desc: '10"x8"', lb: "39", kgm: "58.0", area: "74.19", d: "252", tw: "8.00", bf: "203", tf: "13.5", ixx: "8699", sxx: "690", rxx: "10.8", iyy: "1873", syy: "185", ryy: "5.0" },
  { desc: '10"x8"', lb: "45", kgm: "67.0", area: "85.81", d: "257", tw: "8.89", bf: "204", tf: "15.7", ixx: "10323", sxx: "805", rxx: "11.0", iyy: "2223", syy: "218", ryy: "5.1" },
  // 10"x10"
  { desc: '10"x10"', lb: "49", kgm: "72.9", area: "92.90", d: "253", tw: "8.64", bf: "254", tf: "14.2", ixx: "11321", sxx: "895", rxx: "11.0", iyy: "3888", syy: "306", ryy: "6.5" },
  { desc: '10"x10"', lb: "54", kgm: "80.4", area: "97.29", d: "256", tw: "9.40", bf: "255", tf: "15.6", ixx: "12612", sxx: "983", rxx: "11.1", iyy: "4287", syy: "338", ryy: "6.5" },
  { desc: '10"x10"', lb: "60", kgm: "89.3", area: "113.55", d: "260", tw: "10.67", bf: "256", tf: "17.3", ixx: "14193", sxx: "1093", rxx: "11.2", iyy: "4828", syy: "377", ryy: "6.5" },
  { desc: '10"x10"', lb: "68", kgm: "101.2", area: "129.03", d: "264", tw: "11.94", bf: "257", tf: "19.6", ixx: "16400", sxx: "1241", rxx: "11.3", iyy: "5578", syy: "433", ryy: "6.6" },
  { desc: '10"x10"', lb: "77", kgm: "114.6", area: "145.81", d: "269", tw: "13.46", bf: "259", tf: "22.1", ixx: "18939", sxx: "1408", rxx: "11.4", iyy: "6410", syy: "493", ryy: "6.6" },
  { desc: '10"x10"', lb: "88", kgm: "131.0", area: "167.10", d: "275", tw: "15.37", bf: "261", tf: "25.1", ixx: "22227", sxx: "1614", rxx: "11.5", iyy: "7451", syy: "570", ryy: "6.7" },
  { desc: '10"x10"', lb: "100", kgm: "148.8", area: "189.68", d: "282", tw: "17.27", bf: "263", tf: "28.4", ixx: "25931", sxx: "1835", rxx: "11.7", iyy: "8616", syy: "655", ryy: "6.7" },
  { desc: '10"x10"', lb: "112", kgm: "166.7", area: "212.26", d: "289", tw: "19.18", bf: "265", tf: "31.8", ixx: "29802", sxx: "2065", rxx: "11.8", iyy: "9823", syy: "742", ryy: "6.8" },
  // 12"x4"
  { desc: '12"x4"', lb: "14", kgm: "20.8", area: "26.84", d: "303", tw: "5.08", bf: "101", tf: "5.7", ixx: "3688", sxx: "243", rxx: "11.7", iyy: "98", syy: "20", ryy: "1.9" },
  { desc: '12"x4"', lb: "16", kgm: "23.8", area: "30.39", d: "305", tw: "5.59", bf: "101", tf: "6.7", ixx: "4287", sxx: "280", rxx: "11.9", iyy: "117", syy: "23", ryy: "2.0" },
  { desc: '12"x4"', lb: "19", kgm: "28.3", area: "35.94", d: "309", tw: "5.97", bf: "102", tf: "8.9", ixx: "5411", sxx: "349", rxx: "12.2", iyy: "157", syy: "31", ryy: "2.1" },
  { desc: '12"x4"', lb: "22", kgm: "32.7", area: "41.81", d: "313", tw: "6.60", bf: "102", tf: "10.8", ixx: "6493", sxx: "416", rxx: "12.5", iyy: "194", syy: "38", ryy: "2.2" },
  // 12"x6 1/2"
  { desc: '12"x6\u00BD"', lb: "26", kgm: "38.7", area: "49.35", d: "310", tw: "5.84", bf: "165", tf: "9.7", ixx: "8491", sxx: "547", rxx: "13.1", iyy: "720", syy: "88", ryy: "3.8" },
  { desc: '12"x6\u00BD"', lb: "30", kgm: "44.6", area: "56.71", d: "313", tw: "6.60", bf: "166", tf: "11.2", ixx: "9906", sxx: "633", rxx: "13.2", iyy: "845", syy: "102", ryy: "3.9" },
  { desc: '12"x6\u00BD"', lb: "35", kgm: "52.1", area: "66.45", d: "318", tw: "7.62", bf: "167", tf: "13.2", ixx: "11863", sxx: "747", rxx: "13.3", iyy: "1020", syy: "122", ryy: "3.9" },
  // 12"x8"
  { desc: '12"x8"', lb: "40", kgm: "59.5", area: "76.13", d: "303", tw: "7.49", bf: "203", tf: "13.1", ixx: "12778", sxx: "844", rxx: "13.0", iyy: "1836", syy: "180", ryy: "4.9" },
  { desc: '12"x8"', lb: "45", kgm: "67.0", area: "85.16", d: "306", tw: "8.51", bf: "204", tf: "14.6", ixx: "14485", sxx: "946", rxx: "13.1", iyy: "2081", syy: "203", ryy: "5.0" },
  { desc: '12"x8"', lb: "50", kgm: "74.4", area: "94.84", d: "310", tw: "9.40", bf: "205", tf: "16.3", ixx: "16275", sxx: "1052", rxx: "13.2", iyy: "2343", syy: "228", ryy: "5.0" },
  // 12"x10"
  { desc: '12"x10"', lb: "53", kgm: "78.9", area: "100.64", d: "306", tw: "8.76", bf: "254", tf: "14.6", ixx: "17690", sxx: "1157", rxx: "13.3", iyy: "3987", syy: "315", ryy: "6.3" },
  { desc: '12"x10"', lb: "58", kgm: "86.3", area: "109.68", d: "310", tw: "9.14", bf: "254", tf: "16.3", ixx: "19771", sxx: "1278", rxx: "13.4", iyy: "4454", syy: "351", ryy: "6.4" },
  // 12"x12 1/2"
  { desc: '12"x12\u00BD"', lb: "65", kgm: "96.7", area: "123.23", d: "308", tw: "9.91", bf: "305", tf: "15.4", ixx: "22185", sxx: "1440", rxx: "13.4", iyy: "7242", syy: "477", ryy: "7.7" },
  { desc: '12"x12\u00BD"', lb: "72", kgm: "107.1", area: "136.13", d: "311", tw: "10.92", bf: "306", tf: "17.0", ixx: "24849", sxx: "1596", rxx: "13.5", iyy: "8117", syy: "531", ryy: "7.7" },
  { desc: '12"x12\u00BD"', lb: "79", kgm: "117.6", area: "149.68", d: "314", tw: "11.94", bf: "307", tf: "18.7", ixx: "27555", sxx: "1753", rxx: "13.6", iyy: "8991", syy: "587", ryy: "7.7" },
  { desc: '12"x12\u00BD"', lb: "87", kgm: "129.5", area: "165.16", d: "318", tw: "13.08", bf: "308", tf: "20.6", ixx: "30801", sxx: "1934", rxx: "13.7", iyy: "10031", syy: "651", ryy: "7.8" },
  { desc: '12"x12\u00BD"', lb: "96", kgm: "142.9", area: "181.94", d: "323", tw: "13.97", bf: "309", tf: "22.9", ixx: "34672", sxx: "2147", rxx: "13.8", iyy: "11238", syy: "728", ryy: "7.8" },
  { desc: '12"x12\u00BD"', lb: "106", kgm: "157.7", area: "201.29", d: "327", tw: "15.49", bf: "310", tf: "25.1", ixx: "38834", sxx: "2376", rxx: "13.9", iyy: "12529", syy: "808", ryy: "7.9" },
  { desc: '12"x12\u00BD"', lb: "120", kgm: "178.6", area: "227.74", d: "333", tw: "18.03", bf: "313", tf: "28.1", ixx: "44537", sxx: "2671", rxx: "14.0", iyy: "14360", syy: "918", ryy: "8.0" },
  { desc: '12"x12\u00BD"', lb: "136", kgm: "202.4", area: "257.42", d: "341", tw: "20.07", bf: "315", tf: "31.8", ixx: "51613", sxx: "3048", rxx: "14.2", iyy: "16566", syy: "1052", ryy: "8.0" },
  { desc: '12"x12\u00BD"', lb: "152", kgm: "226.2", area: "288.39", d: "348", tw: "22.10", bf: "317", tf: "35.6", ixx: "59521", sxx: "3425", rxx: "14.4", iyy: "18897", syy: "1193", ryy: "8.1" },
  { desc: '12"x12\u00BD"', lb: "170", kgm: "253.0", area: "322.58", d: "356", tw: "24.38", bf: "319", tf: "39.6", ixx: "68678", sxx: "3851", rxx: "14.6", iyy: "21519", syy: "1349", ryy: "8.2" },
  { desc: '12"x12\u00BD"', lb: "190", kgm: "282.8", area: "360.00", d: "365", tw: "26.92", bf: "322", tf: "44.1", ixx: "78668", sxx: "4310", rxx: "14.8", iyy: "24516", syy: "1524", ryy: "8.3" },
  { desc: '12"x12\u00BD"', lb: "210", kgm: "312.5", area: "398.71", d: "374", tw: "29.97", bf: "325", tf: "48.3", ixx: "89074", sxx: "4785", rxx: "15.0", iyy: "27638", syy: "1704", ryy: "8.3" },
  { desc: '12"x12\u00BD"', lb: "230", kgm: "342.3", area: "436.77", d: "382", tw: "32.64", bf: "328", tf: "52.6", ixx: "100728", sxx: "5260", rxx: "15.2", iyy: "30884", syy: "1885", ryy: "8.4" },
  { desc: '12"x12\u00BD"', lb: "252", kgm: "375.0", area: "478.06", d: "391", tw: "35.43", bf: "330", tf: "57.2", ixx: "113215", sxx: "5785", rxx: "15.4", iyy: "34464", syy: "2081", ryy: "8.5" },
  { desc: '12"x12\u00BD"', lb: "279", kgm: "415.2", area: "528.39", d: "403", tw: "38.86", bf: "334", tf: "62.7", ixx: "129448", sxx: "6440", rxx: "15.6", iyy: "39001", syy: "2343", ryy: "8.6" },
  { desc: '12"x12\u00BD"', lb: "305", kgm: "453.9", area: "578.06", d: "415", tw: "41.28", bf: "336", tf: "68.7", ixx: "147762", sxx: "7128", rxx: "16.0", iyy: "43704", syy: "2606", ryy: "8.7" },
  { desc: '12"x12\u00BD"', lb: "336", kgm: "500.0", area: "637.42", d: "427", tw: "45.09", bf: "340", tf: "75.1", ixx: "168990", sxx: "7915", rxx: "16.3", iyy: "49532", syy: "2901", ryy: "8.8" },
  // 14"x5"
  { desc: '14"x5"', lb: "22", kgm: "32.7", area: "41.87", d: "349", tw: "5.84", bf: "127", tf: "8.5", ixx: "8283", sxx: "475", rxx: "14.1", iyy: "291", syy: "46", ryy: "2.6" },
  { desc: '14"x5"', lb: "26", kgm: "38.7", area: "49.61", d: "353", tw: "6.48", bf: "128", tf: "10.7", ixx: "10198", sxx: "578", rxx: "14.4", iyy: "371", syy: "58", ryy: "2.7" },
  // 14"x6 3/4"
  { desc: '14"x6\u00BE"', lb: "30", kgm: "44.6", area: "57.10", d: "352", tw: "6.86", bf: "171", tf: "9.8", ixx: "12112", sxx: "688", rxx: "14.6", iyy: "816", syy: "95", ryy: "3.8" },
  { desc: '14"x6\u00BE"', lb: "34", kgm: "50.6", area: "64.52", d: "355", tw: "7.24", bf: "171", tf: "11.6", ixx: "14152", sxx: "796", rxx: "14.8", iyy: "970", syy: "113", ryy: "3.9" },
  { desc: '14"x6\u00BE"', lb: "38", kgm: "56.6", area: "72.26", d: "358", tw: "7.87", bf: "172", tf: "13.1", ixx: "16025", sxx: "895", rxx: "14.9", iyy: "1111", syy: "129", ryy: "3.9" },
  // 14"x8"
  { desc: '14"x8"', lb: "43", kgm: "64.0", area: "81.29", d: "347", tw: "7.75", bf: "203", tf: "13.5", ixx: "17815", sxx: "1026", rxx: "14.8", iyy: "1881", syy: "185", ryy: "4.8" },
  { desc: '14"x8"', lb: "48", kgm: "71.4", area: "90.97", d: "350", tw: "8.64", bf: "204", tf: "15.1", ixx: "20146", sxx: "1150", rxx: "14.9", iyy: "2139", syy: "210", ryy: "4.9" },
  { desc: '14"x8"', lb: "53", kgm: "78.9", area: "100.64", d: "354", tw: "9.40", bf: "205", tf: "16.8", ixx: "22518", sxx: "1275", rxx: "15.0", iyy: "2402", syy: "234", ryy: "4.9" },
  // 14"x10"
  { desc: '14"x10"', lb: "61", kgm: "90.8", area: "115.48", d: "353", tw: "9.53", bf: "254", tf: "16.4", ixx: "26639", sxx: "1509", rxx: "15.2", iyy: "4454", syy: "352", ryy: "6.2" },
  { desc: '14"x10"', lb: "68", kgm: "101.2", area: "129.03", d: "357", tw: "10.54", bf: "255", tf: "18.3", ixx: "30052", sxx: "1688", rxx: "15.3", iyy: "5036", syy: "397", ryy: "6.2" },
  { desc: '14"x10"', lb: "74", kgm: "110.1", area: "140.64", d: "360", tw: "11.43", bf: "256", tf: "19.9", ixx: "33090", sxx: "1835", rxx: "15.3", iyy: "5578", syy: "436", ryy: "6.3" },
  { desc: '14"x10"', lb: "82", kgm: "122.0", area: "155.48", d: "363", tw: "12.95", bf: "257", tf: "21.7", ixx: "36670", sxx: "2016", rxx: "15.4", iyy: "6160", syy: "480", ryy: "6.3" },
  // 14"x14 1/2"
  { desc: '14"x14\u00BD"', lb: "90", kgm: "133.9", area: "170.97", d: "356", tw: "11.18", bf: "369", tf: "18.0", ixx: "41582", sxx: "2343", rxx: "15.6", iyy: "15068", syy: "818", ryy: "9.4" },
  { desc: '14"x14\u00BD"', lb: "99", kgm: "147.3", area: "187.74", d: "360", tw: "12.32", bf: "370", tf: "19.8", ixx: "46202", sxx: "2573", rxx: "15.7", iyy: "16733", syy: "905", ryy: "9.4" },
  { desc: '14"x14\u00BD"', lb: "109", kgm: "162.2", area: "206.45", d: "364", tw: "13.34", bf: "371", tf: "21.8", ixx: "51613", sxx: "2835", rxx: "15.8", iyy: "18606", syy: "1003", ryy: "9.5" },
  { desc: '14"x14\u00BD"', lb: "120", kgm: "178.6", area: "227.74", d: "368", tw: "14.99", bf: "373", tf: "23.9", ixx: "57440", sxx: "3114", rxx: "15.8", iyy: "20603", syy: "1106", ryy: "9.5" },
  { desc: '14"x14\u00BD"', lb: "132", kgm: "196.4", area: "250.32", d: "372", tw: "16.38", bf: "374", tf: "26.2", ixx: "63683", sxx: "3425", rxx: "16.0", iyy: "22809", syy: "1221", ryy: "9.6" },
  { desc: '14"x14\u00BD"', lb: "145", kgm: "215.8", area: "275.48", d: "375", tw: "17.27", bf: "394", tf: "27.7", ixx: "71176", sxx: "3802", rxx: "16.1", iyy: "28179", syy: "1431", ryy: "10.1" },
  { desc: '14"x14\u00BD"', lb: "159", kgm: "236.6", area: "301.29", d: "380", tw: "18.92", bf: "395", tf: "30.2", ixx: "79084", sxx: "4162", rxx: "16.2", iyy: "31134", syy: "1576", ryy: "10.2" },
  { desc: '14"x14\u00BD"', lb: "176", kgm: "261.9", area: "334.19", d: "387", tw: "21.08", bf: "398", tf: "33.3", ixx: "89074", sxx: "4605", rxx: "16.3", iyy: "34880", syy: "1753", ryy: "10.2" },
  { desc: '14"x14\u00BD"', lb: "193", kgm: "287.2", area: "366.45", d: "393", tw: "22.61", bf: "399", tf: "36.6", ixx: "99896", sxx: "5080", rxx: "16.5", iyy: "38751", syy: "1950", ryy: "10.3" },
  { desc: '14"x14\u00BD"', lb: "211", kgm: "314.0", area: "400.00", d: "399", tw: "24.89", bf: "401", tf: "39.6", ixx: "110718", sxx: "5539", rxx: "16.6", iyy: "42872", syy: "2130", ryy: "10.3" },
  { desc: '14"x14\u00BD"', lb: "233", kgm: "346.7", area: "441.93", d: "407", tw: "27.18", bf: "404", tf: "43.7", ixx: "125286", sxx: "6145", rxx: "16.8", iyy: "47867", syy: "2376", ryy: "10.4" },
  // 14"x16"
  { desc: '14"x16"', lb: "257", kgm: "382.5", area: "487.74", d: "416", tw: "29.85", bf: "406", tf: "48.0", ixx: "141519", sxx: "6801", rxx: "17.0", iyy: "53694", syy: "2638", ryy: "10.5" },
  { desc: '14"x16"', lb: "283", kgm: "421.1", area: "537.42", d: "425", tw: "32.77", bf: "409", tf: "52.6", ixx: "159833", sxx: "7522", rxx: "17.2", iyy: "59937", syy: "2933", ryy: "10.6" },
  { desc: '14"x16"', lb: "311", kgm: "462.8", area: "589.68", d: "435", tw: "35.81", bf: "412", tf: "57.4", ixx: "180228", sxx: "8292", rxx: "17.5", iyy: "67013", syy: "3261", ryy: "10.7" },
  { desc: '14"x16"', lb: "342", kgm: "509.0", area: "651.61", d: "446", tw: "39.12", bf: "416", tf: "62.7", ixx: "203953", sxx: "9144", rxx: "17.7", iyy: "75338", syy: "3622", ryy: "10.8" },
  { desc: '14"x16"', lb: "370", kgm: "550.6", area: "703.22", d: "455", tw: "42.04", bf: "418", tf: "67.6", ixx: "226430", sxx: "9947", rxx: "18.0", iyy: "82830", syy: "3949", ryy: "10.8" },
  { desc: '14"x16"', lb: "398", kgm: "592.3", area: "754.84", d: "465", tw: "44.96", bf: "421", tf: "72.3", ixx: "249739", sxx: "10750", rxx: "18.2", iyy: "90322", syy: "4293", ryy: "10.9" },
  { desc: '14"x16"', lb: "426", kgm: "634.0", area: "806.45", d: "474", tw: "47.63", bf: "424", tf: "77.1", ixx: "274713", sxx: "11569", rxx: "18.4", iyy: "98231", syy: "4638", ryy: "11.0" },
  // 16"x5 1/2"
  { desc: '16"x5\u00BD"', lb: "26", kgm: "38.7", area: "49.55", d: "399", tw: "6.35", bf: "140", tf: "8.8", ixx: "12529", sxx: "629", rxx: "15.9", iyy: "399", syy: "57", ryy: "2.8" },
  { desc: '16"x5\u00BD"', lb: "31", kgm: "46.1", area: "58.84", d: "403", tw: "6.99", bf: "140", tf: "11.2", ixx: "15609", sxx: "773", rxx: "16.3", iyy: "516", syy: "74", ryy: "3.0" },
  // 16"x7"
  { desc: '16"x7"', lb: "36", kgm: "53.6", area: "68.39", d: "403", tw: "7.49", bf: "177", tf: "10.9", ixx: "18647", sxx: "926", rxx: "16.5", iyy: "1020", syy: "115", ryy: "3.9" },
  { desc: '16"x7"', lb: "40", kgm: "59.5", area: "76.13", d: "407", tw: "7.75", bf: "178", tf: "12.8", ixx: "21561", sxx: "1060", rxx: "16.8", iyy: "1203", syy: "135", ryy: "4.0" },
  { desc: '16"x7"', lb: "45", kgm: "67.0", area: "85.81", d: "410", tw: "8.76", bf: "179", tf: "14.4", ixx: "24391", sxx: "1191", rxx: "16.9", iyy: "1365", syy: "153", ryy: "4.0" },
  { desc: '16"x7"', lb: "50", kgm: "74.4", area: "94.84", d: "413", tw: "9.65", bf: "180", tf: "16.0", ixx: "27430", sxx: "1327", rxx: "17.0", iyy: "1548", syy: "172", ryy: "4.0" },
  { desc: '16"x7"', lb: "57", kgm: "84.8", area: "108.39", d: "417", tw: "10.92", bf: "181", tf: "18.2", ixx: "31550", sxx: "1511", rxx: "17.1", iyy: "1794", syy: "198", ryy: "4.1" },
  // 16"x10 1/4"
  { desc: '16"x10\u00BC"', lb: "67", kgm: "99.7", area: "127.10", d: "415", tw: "10.03", bf: "260", tf: "16.9", ixx: "40374", sxx: "1950", rxx: "17.7", iyy: "4953", syy: "380", ryy: "6.2" },
  { desc: '16"x10\u00BC"', lb: "77", kgm: "114.6", area: "145.81", d: "420", tw: "11.56", bf: "261", tf: "19.3", ixx: "46618", sxx: "2229", rxx: "17.8", iyy: "5744", syy: "441", ryy: "6.2" },
  { desc: '16"x10\u00BC"', lb: "89", kgm: "132.4", area: "169.03", d: "425", tw: "13.34", bf: "263", tf: "22.2", ixx: "54526", sxx: "2573", rxx: "17.9", iyy: "6785", syy: "515", ryy: "6.3" },
  { desc: '16"x10\u00BC"', lb: "100", kgm: "148.8", area: "189.68", d: "431", tw: "14.86", bf: "265", tf: "25.0", ixx: "62435", sxx: "2901", rxx: "18.0", iyy: "7742", syy: "585", ryy: "6.4" },
  // 18"x6"
  { desc: '18"x6"', lb: "35", kgm: "52.1", area: "66.45", d: "450", tw: "7.62", bf: "152", tf: "10.8", ixx: "24391", sxx: "1085", rxx: "19.1", iyy: "633", syy: "83", ryy: "3.1" },
  { desc: '18"x6"', lb: "40", kgm: "59.5", area: "76.13", d: "455", tw: "7.87", bf: "153", tf: "13.1", ixx: "29387", sxx: "1293", rxx: "19.6", iyy: "774", syy: "101", ryy: "3.2" },
  { desc: '18"x6"', lb: "46", kgm: "68.5", area: "87.10", d: "459", tw: "9.14", bf: "154", tf: "15.0", ixx: "33922", sxx: "1478", rxx: "19.7", iyy: "903", syy: "117", ryy: "3.2" },
  // 18"x7 1/2"
  { desc: '18"x7\u00BD"', lb: "50", kgm: "74.4", area: "95.48", d: "457", tw: "9.14", bf: "190", tf: "14.5", ixx: "38001", sxx: "1664", rxx: "19.9", iyy: "1577", syy: "166", ryy: "4.1" },
  { desc: '18"x7\u00BD"', lb: "55", kgm: "81.9", area: "104.52", d: "460", tw: "10.03", bf: "191", tf: "15.9", ixx: "42169", sxx: "1830", rxx: "20.1", iyy: "1744", syy: "183", ryy: "4.1" },
  { desc: '18"x7\u00BD"', lb: "60", kgm: "89.3", area: "113.55", d: "463", tw: "10.92", bf: "192", tf: "17.3", ixx: "46202", sxx: "2000", rxx: "20.2", iyy: "1927", syy: "201", ryy: "4.1" },
  { desc: '18"x7\u00BD"', lb: "65", kgm: "96.7", area: "123.23", d: "466", tw: "11.43", bf: "192", tf: "19.3", ixx: "51613", sxx: "2212", rxx: "20.5", iyy: "2156", syy: "225", ryy: "4.2" },
  { desc: '18"x7\u00BD"', lb: "71", kgm: "105.6", area: "134.84", d: "469", tw: "12.57", bf: "194", tf: "20.6", ixx: "56608", sxx: "2412", rxx: "20.5", iyy: "2381", syy: "246", ryy: "4.2" },
  // 18"x11 3/4"
  { desc: '18"x11\u00BE"', lb: "76", kgm: "113.1", area: "143.87", d: "460", tw: "11.18", bf: "298", tf: "17.0", ixx: "57440", sxx: "2500", rxx: "20.0", iyy: "7493", syy: "504", ryy: "7.2" },
  { desc: '18"x11\u00BE"', lb: "86", kgm: "128.0", area: "163.23", d: "467", tw: "11.94", bf: "298", tf: "19.6", ixx: "67429", sxx: "2890", rxx: "20.3", iyy: "8616", syy: "577", ryy: "7.3" },
  { desc: '18"x11\u00BE"', lb: "97", kgm: "144.3", area: "183.87", d: "472", tw: "13.72", bf: "300", tf: "22.1", ixx: "77001", sxx: "3261", rxx: "20.5", iyy: "9906", syy: "661", ryy: "7.3" },
  { desc: '18"x11\u00BE"', lb: "106", kgm: "157.7", area: "200.64", d: "476", tw: "15.00", bf: "301", tf: "24.0", ixx: "84575", sxx: "3556", rxx: "20.5", iyy: "10906", syy: "724", ryy: "7.4" },
  { desc: '18"x11\u00BE"', lb: "119", kgm: "177.1", area: "225.81", d: "481", tw: "16.51", bf: "303", tf: "27.1", ixx: "97313", sxx: "4046", rxx: "20.8", iyy: "12529", syy: "828", ryy: "7.4" },
  // 21"x6 1/2"
  { desc: '21"x6\u00BD"', lb: "44", kgm: "65.5", area: "83.87", d: "525", tw: "8.89", bf: "165", tf: "11.4", ixx: "43584", sxx: "1664", rxx: "22.8", iyy: "845", syy: "102", ryy: "3.2" },
  { desc: '21"x6\u00BD"', lb: "50", kgm: "74.4", area: "95.48", d: "529", tw: "9.65", bf: "166", tf: "13.6", ixx: "52446", sxx: "1984", rxx: "23.4", iyy: "1020", syy: "123", ryy: "3.3" },
  { desc: '21"x6\u00BD"', lb: "57", kgm: "84.8", area: "108.39", d: "535", tw: "10.29", bf: "166", tf: "16.5", ixx: "65018", sxx: "2434", rxx: "24.5", iyy: "1282", syy: "154", ryy: "3.4" },
  // 21"x8 1/4"
  { desc: '21"x8\u00BC"', lb: "62", kgm: "92.2", area: "117.42", d: "533", tw: "10.16", bf: "210", tf: "15.6", ixx: "72177", sxx: "2712", rxx: "24.8", iyy: "2535", syy: "241", ryy: "4.6" },
  { desc: '21"x8\u00BC"', lb: "68", kgm: "101.2", area: "129.03", d: "537", tw: "10.92", bf: "210", tf: "17.4", ixx: "80999", sxx: "3016", rxx: "25.1", iyy: "2868", syy: "273", ryy: "4.7" },
  { desc: '21"x8\u00BC"', lb: "73", kgm: "108.6", area: "138.71", d: "541", tw: "11.18", bf: "211", tf: "18.8", ixx: "88155", sxx: "3261", rxx: "25.2", iyy: "3092", syy: "293", ryy: "4.7" },
  { desc: '21"x8\u00BC"', lb: "83", kgm: "123.5", area: "157.42", d: "544", tw: "13.08", bf: "213", tf: "21.1", ixx: "100728", sxx: "3703", rxx: "25.3", iyy: "3567", syy: "335", ryy: "4.8" },
  // 21"x12 1/4"
  { desc: '21"x12\u00BC"', lb: "93", kgm: "138.4", area: "176.77", d: "549", tw: "12.70", bf: "311", tf: "20.3", ixx: "119039", sxx: "4341", rxx: "25.9", iyy: "12529", syy: "805", ryy: "8.4" },
  { desc: '21"x12\u00BC"', lb: "101", kgm: "150.3", area: "191.61", d: "552", tw: "13.97", bf: "313", tf: "21.6", ixx: "129032", sxx: "4671", rxx: "25.9", iyy: "13611", syy: "870", ryy: "8.4" },
  { desc: '21"x12\u00BC"', lb: "111", kgm: "165.2", area: "210.32", d: "556", tw: "15.37", bf: "314", tf: "23.6", ixx: "143025", sxx: "5146", rxx: "26.1", iyy: "14901", syy: "948", ryy: "8.4" },
  { desc: '21"x12\u00BC"', lb: "122", kgm: "181.5", area: "231.61", d: "560", tw: "16.76", bf: "315", tf: "26.0", ixx: "158683", sxx: "5670", rxx: "26.2", iyy: "16608", syy: "1053", ryy: "8.5" },
  { desc: '21"x12\u00BC"', lb: "132", kgm: "196.4", area: "250.32", d: "564", tw: "18.41", bf: "317", tf: "27.9", ixx: "172260", sxx: "6109", rxx: "26.2", iyy: "18106", syy: "1143", ryy: "8.5" },
  { desc: '21"x12\u00BC"', lb: "147", kgm: "218.8", area: "278.71", d: "569", tw: "20.07", bf: "318", tf: "31.5", ixx: "196151", sxx: "6893", rxx: "26.5", iyy: "20687", syy: "1301", ryy: "8.6" },
  // 24"x7"
  { desc: '24"x7"', lb: "55", kgm: "81.9", area: "104.52", d: "599", tw: "10.03", bf: "178", tf: "13.0", ixx: "78668", sxx: "2622", rxx: "27.4", iyy: "1282", syy: "144", ryy: "3.5" },
  { desc: '24"x7"', lb: "62", kgm: "92.2", area: "117.42", d: "603", tw: "10.80", bf: "179", tf: "15.0", ixx: "92661", sxx: "3066", rxx: "28.1", iyy: "1498", syy: "167", ryy: "3.6" },
  { desc: '24"x7"', lb: "68", kgm: "101.2", area: "129.03", d: "607", tw: "11.18", bf: "179", tf: "17.0", ixx: "106653", sxx: "3507", rxx: "28.8", iyy: "1706", syy: "191", ryy: "3.6" },
  { desc: '24"x7"', lb: "76", kgm: "113.1", area: "143.87", d: "611", tw: "12.70", bf: "180", tf: "18.8", ixx: "118981", sxx: "3892", rxx: "28.8", iyy: "1935", syy: "215", ryy: "3.7" },
  { desc: '24"x7"', lb: "84", kgm: "125.0", area: "159.35", d: "616", tw: "13.72", bf: "182", tf: "20.3", ixx: "131726", sxx: "4277", rxx: "28.8", iyy: "2127", syy: "234", ryy: "3.7" },
  // 24"x9"
  { desc: '24"x9"', lb: "94", kgm: "139.9", area: "178.06", d: "617", tw: "13.21", bf: "229", tf: "22.2", ixx: "156352", sxx: "5064", rxx: "29.6", iyy: "4454", syy: "389", ryy: "5.0" },
  { desc: '24"x9"', lb: "104", kgm: "154.8", area: "197.42", d: "621", tw: "14.73", bf: "230", tf: "24.6", ixx: "176743", sxx: "5695", rxx: "29.9", iyy: "4953", syy: "430", ryy: "5.0" },
  { desc: '24"x9"', lb: "117", kgm: "174.1", area: "221.94", d: "625", tw: "16.51", bf: "231", tf: "27.7", ixx: "201885", sxx: "6456", rxx: "30.2", iyy: "5661", syy: "490", ryy: "5.1" },
  // 24"x12 1/2"
  { desc: '24"x12\u00BD"', lb: "104", kgm: "154.8", area: "197.42", d: "612", tw: "12.70", bf: "325", tf: "19.1", ixx: "176743", sxx: "5768", rxx: "29.9", iyy: "17648", syy: "1085", ryy: "9.5" },
  { desc: '24"x12\u00BD"', lb: "117", kgm: "174.1", area: "221.94", d: "616", tw: "14.22", bf: "325", tf: "21.6", ixx: "201885", sxx: "6555", rxx: "30.2", iyy: "20062", syy: "1234", ryy: "9.5" },
  { desc: '24"x12\u00BD"', lb: "131", kgm: "194.9", area: "248.39", d: "622", tw: "15.75", bf: "327", tf: "24.4", ixx: "231791", sxx: "7457", rxx: "30.5", iyy: "22768", syy: "1393", ryy: "9.6" },
  { desc: '24"x12\u00BD"', lb: "146", kgm: "217.3", area: "277.42", d: "628", tw: "17.78", bf: "329", tf: "27.2", ixx: "261697", sxx: "8334", rxx: "30.7", iyy: "25724", syy: "1564", ryy: "9.6" },
  { desc: '24"x12\u00BD"', lb: "162", kgm: "241.2", area: "307.74", d: "633", tw: "19.56", bf: "330", tf: "30.2", ixx: "296933", sxx: "9388", rxx: "31.0", iyy: "28930", syy: "1753", ryy: "9.7" },
  // 27"x10"
  { desc: '27"x10"', lb: "84", kgm: "125.0", area: "159.35", d: "680", tw: "11.68", bf: "253", tf: "16.3", ixx: "146513", sxx: "4293", rxx: "30.3", iyy: "4454", syy: "352", ryy: "5.3" },
  { desc: '27"x10"', lb: "94", kgm: "139.9", area: "178.06", d: "684", tw: "12.95", bf: "254", tf: "18.3", ixx: "167988", sxx: "4884", rxx: "30.7", iyy: "5078", syy: "400", ryy: "5.3" },
  { desc: '27"x10"', lb: "102", kgm: "151.8", area: "193.55", d: "689", tw: "13.46", bf: "255", tf: "20.1", ixx: "186879", sxx: "5424", rxx: "31.1", iyy: "5578", syy: "437", ryy: "5.4" },
  { desc: '27"x10"', lb: "114", kgm: "169.6", area: "216.13", d: "693", tw: "15.24", bf: "257", tf: "22.2", ixx: "211189", sxx: "6096", rxx: "31.3", iyy: "6327", syy: "492", ryy: "5.4" },
  // 27"x14"
  { desc: '27"x14"', lb: "146", kgm: "217.3", area: "277.42", d: "697", tw: "16.51", bf: "356", tf: "25.4", ixx: "268870", sxx: "7718", rxx: "31.1", iyy: "26142", syy: "1468", ryy: "9.7" },
  { desc: '27"x14"', lb: "161", kgm: "239.6", area: "305.16", d: "701", tw: "18.29", bf: "358", tf: "27.9", ixx: "301274", sxx: "8596", rxx: "31.4", iyy: "29387", syy: "1641", ryy: "9.8" },
  { desc: '27"x14"', lb: "178", kgm: "264.9", area: "337.42", d: "706", tw: "20.07", bf: "359", tf: "31.0", ixx: "340672", sxx: "9643", rxx: "31.8", iyy: "33090", syy: "1842", ryy: "9.9" },
  // 30"x10 1/2"
  { desc: '30"x10\u00BD"', lb: "90", kgm: "133.9", area: "170.97", d: "756", tw: "11.68", bf: "267", tf: "16.5", ixx: "213854", sxx: "5654", rxx: "35.4", iyy: "5078", syy: "380", ryy: "5.5" },
  { desc: '30"x10\u00BD"', lb: "99", kgm: "147.3", area: "187.74", d: "760", tw: "13.21", bf: "268", tf: "17.5", ixx: "236411", sxx: "6219", rxx: "35.5", iyy: "5578", syy: "416", ryy: "5.5" },
  { desc: '30"x10\u00BD"', lb: "108", kgm: "160.7", area: "204.52", d: "764", tw: "13.97", bf: "269", tf: "19.3", ixx: "261697", sxx: "6849", rxx: "35.8", iyy: "6160", syy: "458", ryy: "5.5" },
  { desc: '30"x10\u00BD"', lb: "116", kgm: "172.6", area: "220.00", d: "768", tw: "14.99", bf: "270", tf: "20.6", ixx: "283838", sxx: "7391", rxx: "35.9", iyy: "6660", syy: "493", ryy: "5.5" },
  { desc: '30"x10\u00BD"', lb: "124", kgm: "184.5", area: "235.48", d: "772", tw: "16.51", bf: "271", tf: "21.6", ixx: "302063", sxx: "7816", rxx: "35.8", iyy: "7118", syy: "525", ryy: "5.5" },
  // 30"x15"
  { desc: '30"x15"', lb: "132", kgm: "196.4", area: "250.32", d: "765", tw: "14.73", bf: "381", tf: "22.9", ixx: "316056", sxx: "8268", rxx: "35.5", iyy: "26142", syy: "1374", ryy: "10.2" },
  { desc: '30"x15"', lb: "150", kgm: "223.2", area: "284.52", d: "772", tw: "16.51", bf: "383", tf: "26.0", ixx: "367094", sxx: "9519", rxx: "35.9", iyy: "30219", syy: "1578", ryy: "10.3" },
  { desc: '30"x15"', lb: "173", kgm: "257.4", area: "327.74", d: "781", tw: "19.05", bf: "386", tf: "29.7", ixx: "432140", sxx: "11061", rxx: "36.3", iyy: "35505", syy: "1839", ryy: "10.4" },
  { desc: '30"x15"', lb: "191", kgm: "284.2", area: "361.94", d: "787", tw: "21.08", bf: "388", tf: "32.7", ixx: "486009", sxx: "12341", rxx: "36.6", iyy: "39834", syy: "2053", ryy: "10.5" },
  { desc: '30"x15"', lb: "211", kgm: "314.0", area: "400.00", d: "793", tw: "23.11", bf: "390", tf: "36.1", ixx: "548543", sxx: "13821", rxx: "37.0", iyy: "44953", syy: "2306", ryy: "10.6" },
  // 33"x11 1/2"
  { desc: '33"x11\u00BD"', lb: "118", kgm: "175.6", area: "223.87", d: "836", tw: "13.97", bf: "292", tf: "19.6", ixx: "343337", sxx: "8203", rxx: "39.2", iyy: "8283", syy: "567", ryy: "6.1" },
  { desc: '33"x11\u00BD"', lb: "130", kgm: "193.5", area: "246.45", d: "841", tw: "15.49", bf: "293", tf: "21.6", ixx: "385317", sxx: "9160", rxx: "39.5", iyy: "9323", syy: "636", ryy: "6.1" },
  { desc: '33"x11\u00BD"', lb: "141", kgm: "209.8", area: "267.74", d: "846", tw: "16.76", bf: "294", tf: "23.4", ixx: "425217", sxx: "10038", rxx: "39.9", iyy: "10198", syy: "693", ryy: "6.2" },
  { desc: '33"x11\u00BD"', lb: "152", kgm: "226.2", area: "288.39", d: "851", tw: "18.03", bf: "295", tf: "25.4", ixx: "467614", sxx: "10993", rxx: "40.3", iyy: "11238", syy: "761", ryy: "6.2" },
  // 33"x15 3/4"
  { desc: '33"x15\u00BE"', lb: "201", kgm: "299.1", area: "381.29", d: "864", tw: "21.08", bf: "400", tf: "33.3", ixx: "631433", sxx: "14609", rxx: "40.7", iyy: "44953", syy: "2249", ryy: "10.9" },
  { desc: '33"x15\u00BE"', lb: "220", kgm: "327.4", area: "416.77", d: "870", tw: "22.86", bf: "401", tf: "36.6", ixx: "703610", sxx: "16175", rxx: "41.1", iyy: "50365", syy: "2510", ryy: "11.0" },
  { desc: '33"x15\u00BE"', lb: "241", kgm: "358.7", area: "456.77", d: "876", tw: "25.15", bf: "403", tf: "39.6", ixx: "777452", sxx: "17741", rxx: "41.3", iyy: "55777", syy: "2769", ryy: "11.1" },
  // 36"x12"
  { desc: '36"x12"', lb: "135", kgm: "200.9", area: "256.13", d: "912", tw: "15.24", bf: "305", tf: "20.1", ixx: "504651", sxx: "11061", rxx: "44.4", iyy: "9906", syy: "649", ryy: "6.2" },
  { desc: '36"x12"', lb: "150", kgm: "223.2", area: "284.52", d: "917", tw: "16.51", bf: "306", tf: "23.1", ixx: "580158", sxx: "12654", rxx: "45.1", iyy: "11487", syy: "751", ryy: "6.4" },
  { desc: '36"x12"', lb: "160", kgm: "238.1", area: "303.23", d: "922", tw: "17.27", bf: "307", tf: "24.9", ixx: "636767", sxx: "13821", rxx: "45.8", iyy: "12529", syy: "816", ryy: "6.4" },
  { desc: '36"x12"', lb: "170", kgm: "253.0", area: "322.58", d: "927", tw: "19.05", bf: "308", tf: "25.9", ixx: "679997", sxx: "14666", rxx: "45.9", iyy: "13278", syy: "862", ryy: "6.4" },
  { desc: '36"x12"', lb: "182", kgm: "270.8", area: "345.16", d: "932", tw: "19.56", bf: "309", tf: "28.0", ixx: "745877", sxx: "16003", rxx: "46.5", iyy: "14443", syy: "935", ryy: "6.5" },
  { desc: '36"x12"', lb: "194", kgm: "288.7", area: "367.74", d: "938", tw: "21.08", bf: "311", tf: "29.4", ixx: "807578", sxx: "17221", rxx: "46.8", iyy: "15692", syy: "1009", ryy: "6.5" },
  { desc: '36"x12"', lb: "210", kgm: "312.5", area: "398.71", d: "943", tw: "22.86", bf: "312", tf: "32.0", ixx: "894541", sxx: "18968", rxx: "47.4", iyy: "17232", syy: "1105", ryy: "6.6" },
  { desc: '36"x12"', lb: "230", kgm: "342.3", area: "436.77", d: "950", tw: "25.15", bf: "314", tf: "34.8", ixx: "997751", sxx: "21004", rxx: "47.8", iyy: "19064", syy: "1214", ryy: "6.6" },
  { desc: '36"x12"', lb: "245", kgm: "364.6", area: "464.52", d: "956", tw: "26.42", bf: "316", tf: "37.1", ixx: "1085546", sxx: "22704", rxx: "48.3", iyy: "20687", syy: "1309", ryy: "6.7" },
  { desc: '36"x12"', lb: "260", kgm: "386.9", area: "493.55", d: "963", tw: "27.94", bf: "318", tf: "39.4", ixx: "1177505", sxx: "24456", rxx: "48.8", iyy: "22435", syy: "1412", ryy: "6.7" },
  { desc: '36"x12"', lb: "280", kgm: "416.6", area: "532.26", d: "971", tw: "29.72", bf: "319", tf: "43.4", ixx: "1315953", sxx: "27105", rxx: "49.7", iyy: "25265", syy: "1584", ryy: "6.9" },
  { desc: '36"x12"', lb: "300", kgm: "446.4", area: "569.03", d: "978", tw: "31.75", bf: "321", tf: "46.2", ixx: "1442150", sxx: "29513", rxx: "50.3", iyy: "27638", syy: "1721", ryy: "7.0" },
  // 36"x16 1/2"
  { desc: '36"x16\u00BD"', lb: "232", kgm: "345.2", area: "440.00", d: "943", tw: "24.00", bf: "419", tf: "36.6", ixx: "1055641", sxx: "22384", rxx: "49.0", iyy: "56608", syy: "2704", ryy: "11.3" },
  { desc: '36"x16\u00BD"', lb: "256", kgm: "380.9", area: "485.16", d: "950", tw: "26.16", bf: "421", tf: "40.6", ixx: "1193674", sxx: "25121", rxx: "49.6", iyy: "64185", syy: "3049", ryy: "11.5" },
  { desc: '36"x16\u00BD"', lb: "282", kgm: "419.6", area: "534.84", d: "958", tw: "28.70", bf: "424", tf: "44.5", ixx: "1348371", sxx: "28157", rxx: "50.2", iyy: "72593", syy: "3425", ryy: "11.6" },
  { desc: '36"x16\u00BD"', lb: "302", kgm: "449.4", area: "574.84", d: "965", tw: "30.48", bf: "426", tf: "48.3", ixx: "1499903", sxx: "31052", rxx: "51.1", iyy: "81416", syy: "3826", ryy: "11.9" },
  // 40"x12"
  { desc: '40"x12"', lb: "149", kgm: "221.7", area: "283.23", d: "1017", tw: "16.51", bf: "305", tf: "21.1", ixx: "891876", sxx: "17533", rxx: "56.1", iyy: "10198", syy: "669", ryy: "6.0" },
  { desc: '40"x12"', lb: "167", kgm: "248.5", area: "316.77", d: "1024", tw: "18.54", bf: "306", tf: "23.6", ixx: "1017658", sxx: "19876", rxx: "56.7", iyy: "11487", syy: "751", ryy: "6.0" },
  { desc: '40"x12"', lb: "183", kgm: "272.3", area: "347.10", d: "1031", tw: "20.07", bf: "308", tf: "26.4", ixx: "1156937", sxx: "22437", rxx: "57.7", iyy: "13111", syy: "851", ryy: "6.1" },
  { desc: '40"x12"', lb: "199", kgm: "296.1", area: "377.42", d: "1037", tw: "22.10", bf: "309", tf: "28.4", ixx: "1282719", sxx: "24735", rxx: "58.3", iyy: "14318", syy: "927", ryy: "6.2" },
  { desc: '40"x12"', lb: "215", kgm: "320.0", area: "407.74", d: "1044", tw: "24.13", bf: "311", tf: "30.2", ixx: "1400835", sxx: "26836", rxx: "58.6", iyy: "15484", syy: "996", ryy: "6.2" },
  { desc: '40"x12"', lb: "235", kgm: "349.7", area: "445.81", d: "1053", tw: "26.16", bf: "312", tf: "33.5", ixx: "1573018", sxx: "29882", rxx: "59.4", iyy: "17441", syy: "1118", ryy: "6.3" },
  { desc: '40"x12"', lb: "264", kgm: "392.8", area: "500.64", d: "1063", tw: "29.21", bf: "314", tf: "37.6", ixx: "1811622", sxx: "34094", rxx: "60.2", iyy: "19979", syy: "1272", ryy: "6.3" },
  { desc: '40"x12"', lb: "278", kgm: "413.6", area: "527.10", d: "1068", tw: "31.24", bf: "316", tf: "39.1", ixx: "1933322", sxx: "36197", rxx: "60.6", iyy: "21186", syy: "1341", ryy: "6.3" },
  { desc: '40"x12"', lb: "294", kgm: "437.5", area: "557.42", d: "1073", tw: "33.27", bf: "317", tf: "41.1", ixx: "2059103", sxx: "38365", rxx: "60.8", iyy: "22435", syy: "1416", ryy: "6.3" },
  { desc: '40"x12"', lb: "324", kgm: "482.1", area: "614.84", d: "1083", tw: "36.58", bf: "319", tf: "45.5", ixx: "2327327", sxx: "42963", rxx: "61.5", iyy: "25265", syy: "1584", ryy: "6.4" },
  { desc: '40"x12"', lb: "362", kgm: "538.6", area: "687.10", d: "1095", tw: "40.64", bf: "322", tf: "51.1", ixx: "2695620", sxx: "49238", rxx: "62.6", iyy: "29220", syy: "1814", ryy: "6.5" },
  { desc: '40"x12"', lb: "392", kgm: "583.3", area: "743.23", d: "1105", tw: "43.69", bf: "325", tf: "55.6", ixx: "3005430", sxx: "54405", rxx: "63.6", iyy: "32674", syy: "2008", ryy: "6.6" },
  { desc: '40"x12"', lb: "431", kgm: "641.4", area: "817.42", d: "1117", tw: "47.75", bf: "328", tf: "61.2", ixx: "3406215", sxx: "61005", rxx: "64.5", iyy: "36920", syy: "2252", ryy: "6.7" },
  { desc: '40"x12"', lb: "466", kgm: "693.4", area: "883.87", d: "1127", tw: "52.07", bf: "330", tf: "65.8", ixx: "3771343", sxx: "66873", rxx: "65.3", iyy: "40749", syy: "2470", ryy: "6.8" },
  { desc: '40"x12"', lb: "503", kgm: "748.5", area: "954.19", d: "1138", tw: "56.39", bf: "333", tf: "70.6", ixx: "4178142", sxx: "73403", rxx: "66.2", iyy: "44953", syy: "2704", ryy: "6.9" },
  // 44"x16"
  { desc: '44"x16"', lb: "230", kgm: "342.3", area: "436.77", d: "1118", tw: "24.89", bf: "406", tf: "29.2", ixx: "2155063", sxx: "38569", rxx: "70.2", iyy: "32257", syy: "1589", ryy: "8.6" },
  { desc: '44"x16"', lb: "262", kgm: "389.9", area: "496.77", d: "1130", tw: "28.19", bf: "409", tf: "33.3", ixx: "2523356", sxx: "44711", rxx: "71.3", iyy: "37962", syy: "1857", ryy: "8.7" },
  { desc: '44"x16"', lb: "290", kgm: "431.5", area: "550.32", d: "1140", tw: "31.24", bf: "412", tf: "36.6", ixx: "2866146", sxx: "50270", rxx: "72.2", iyy: "43162", syy: "2095", ryy: "8.9" },
  { desc: '44"x16"', lb: "335", kgm: "498.5", area: "635.48", d: "1156", tw: "35.56", bf: "416", tf: "43.2", ixx: "3473189", sxx: "60090", rxx: "73.9", iyy: "52862", syy: "2541", ryy: "9.1" },
];

/* ── Shared table styles ── */
const th = "font-[family-name:var(--font-barlow)] text-xs font-bold uppercase tracking-wider text-[#FF7F00] text-left py-3 px-3";
const td = "font-[family-name:var(--font-inter)] text-sm text-[#B0C4DE] py-2.5 px-3";
const tdW = "font-[family-name:var(--font-inter)] text-sm text-white py-2.5 px-3 font-medium";

function DataTable({ title, id, children }: { title: string; id: string; children: React.ReactNode }) {
  return (
    <section id={id} className="py-20 lg:py-28 odd:bg-[#1B4375] even:bg-[#153460]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
        <h2
          className="font-[family-name:var(--font-barlow)] font-black uppercase leading-tight text-white mb-10"
          style={{ fontSize: "clamp(28px, 4vw, 48px)" }}
        >
          {title}
        </h2>
        {children}
      </div>
    </section>
  );
}

export default function PerfilesEstructuralesPage() {
  return (
    <>
      <JsonLd data={productSchema} />
      <JsonLd data={faqSchema} />
      <Navbar />
      <main>
        <ServiceHero
          eyebrow="Productos"
          title="Perfiles Estructurales de Acero"
          id="perfiles_estructurales_hero"
          image="/perfiles-estructurales-home.jpeg"
          imageAlt="Perfiles estructurales de acero vigas IPR y canales en planta Aamsa Nuevo León"
        />

        {/* Intro */}
        <section className="py-16 bg-[#1B4375]">
          <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
            <p className="font-[family-name:var(--font-inter)] text-lg text-[#B0C4DE] leading-relaxed max-w-3xl">
              Los perfiles estructurales son aquellos que se utilizan en piezas de construcción, manufactura y fábricas con alto rendimiento. Contamos con asesoría técnica especializada y entregas rápidas para proyectos industriales desde nuestra planta en Guadalupe, Nuevo León.
            </p>
          </div>
        </section>

        {/* ═══ Ángulos Estructurales ═══ */}
        <DataTable title="Ángulos Estructurales" id="angulos_estructurales">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1100px] border-collapse">
              <thead>
                <tr className="border-b-2 border-[#FF7F00]">
                  <th className={th}>Espesor</th>
                  <th className={th}>Medida (pulg)</th>
                  <th className={th}>mm</th>
                  <th className={th}>Kg/m</th>
                  <th className={th}>Kg/pza*</th>
                  <th className={th}>cm²</th>
                  <th className={th}>I cm⁴</th>
                  <th className={th}>S cm³</th>
                  <th className={th}>R cm</th>
                  <th className={th}>X=y cm</th>
                  <th className={th}>R min cm</th>
                </tr>
              </thead>
              <tbody>
                {angulosEstructurales.map((r, i) => (
                  <tr key={i} className="border-b border-[#2261AE] hover:bg-[#153460]/50">
                    <td className={tdW}>{r.espesor}</td>
                    <td className={tdW}>{r.medida}</td>
                    <td className={td}>{r.mm}</td>
                    <td className={td}>{r.kgm}</td>
                    <td className={td}>{r.kgpza}</td>
                    <td className={td}>{r.cm2}</td>
                    <td className={td}>{r.i}</td>
                    <td className={td}>{r.s}</td>
                    <td className={td}>{r.r}</td>
                    <td className={td}>{r.xy}</td>
                    <td className={td}>{r.rmin}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="font-[family-name:var(--font-inter)] text-xs text-[#B0C4DE]/60 mt-4">
            *Peso por pieza en tramo de 6.10 metros
          </p>
        </DataTable>

        {/* ═══ Canales CPS ═══ */}
        <DataTable title="Canales CPS" id="canales_cps">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1400px] border-collapse">
              <thead>
                <tr className="border-b-2 border-[#FF7F00]">
                  <th className={th}>Peralte</th>
                  <th className={th}>mm</th>
                  <th className={th}>Patín mm</th>
                  <th className={th}>Kg/m</th>
                  <th className={th}>Kg/pza</th>
                  <th className={th}>cm²</th>
                  <th className={th}>Alma mm</th>
                  <th className={th}>Patín mm</th>
                  <th className={th}>S X-X cm³</th>
                  <th className={th}>I X-X cm⁴</th>
                  <th className={th}>r X-X cm</th>
                  <th className={th}>S Y-Y cm³</th>
                  <th className={th}>I Y-Y cm⁴</th>
                  <th className={th}>r Y-Y cm</th>
                  <th className={th}>X cm</th>
                </tr>
              </thead>
              <tbody>
                {canalesCPS.map((r, i) => (
                  <tr key={i} className="border-b border-[#2261AE] hover:bg-[#153460]/50">
                    <td className={tdW}>{r.peralte}</td>
                    <td className={td}>{r.mm}</td>
                    <td className={td}>{r.patin}</td>
                    <td className={td}>{r.kgm}</td>
                    <td className={td}>{r.kgpza}</td>
                    <td className={td}>{r.cm2}</td>
                    <td className={td}>{r.alma}</td>
                    <td className={td}>{r.patinE}</td>
                    <td className={td}>{r.sxx}</td>
                    <td className={td}>{r.ixx}</td>
                    <td className={td}>{r.rxx}</td>
                    <td className={td}>{r.syy}</td>
                    <td className={td}>{r.iyy}</td>
                    <td className={td}>{r.ryy}</td>
                    <td className={td}>{r.x}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </DataTable>

        {/* ═══ Cuadrados ═══ */}
        <DataTable title="Cuadrados" id="cuadrados">
          <div className="overflow-x-auto">
            <table className="w-full max-w-4xl border-collapse">
              <thead>
                <tr className="border-b-2 border-[#FF7F00]">
                  <th className={th}>Medida (pulg)</th>
                  <th className={th}>mm</th>
                  <th className={th}>Kg/m</th>
                  <th className={th}>Kg/pieza*</th>
                  <th className={th}>pulg²</th>
                  <th className={th}>mm²</th>
                </tr>
              </thead>
              <tbody>
                {cuadrados.map((r, i) => (
                  <tr key={i} className="border-b border-[#2261AE] hover:bg-[#153460]/50">
                    <td className={tdW}>{r.medida}</td>
                    <td className={td}>{r.mm}</td>
                    <td className={td}>{r.kgm}</td>
                    <td className={td}>{r.kgpza}</td>
                    <td className={td}>{r.pulg2}</td>
                    <td className={td}>{r.mm2}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="font-[family-name:var(--font-inter)] text-xs text-[#B0C4DE]/60 mt-4">
            *Peso por pieza en tramo de 6.10 metros
          </p>
        </DataTable>

        {/* ═══ Redondos ═══ */}
        <DataTable title="Redondos" id="redondos">
          <div className="overflow-x-auto">
            <table className="w-full max-w-4xl border-collapse">
              <thead>
                <tr className="border-b-2 border-[#FF7F00]">
                  <th className={th}>Medida (pulg)</th>
                  <th className={th}>mm</th>
                  <th className={th}>Kg/m</th>
                  <th className={th}>Kg/pieza*</th>
                  <th className={th}>pulg²</th>
                  <th className={th}>mm²</th>
                </tr>
              </thead>
              <tbody>
                {redondos.map((r, i) => (
                  <tr key={i} className="border-b border-[#2261AE] hover:bg-[#153460]/50">
                    <td className={tdW}>{r.medida}</td>
                    <td className={td}>{r.mm}</td>
                    <td className={td}>{r.kgm}</td>
                    <td className={td}>{r.kgpza}</td>
                    <td className={td}>{r.pulg2}</td>
                    <td className={td}>{r.mm2}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="font-[family-name:var(--font-inter)] text-xs text-[#B0C4DE]/60 mt-4">
            *Peso por pieza en tramo de 6.10 metros
          </p>
        </DataTable>

        {/* ═══ Soleras ═══ */}
        <DataTable title="Soleras" id="soleras">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] border-collapse">
              <thead>
                <tr className="border-b-2 border-[#FF7F00]">
                  <th className={th}>Espesor (pulg)</th>
                  <th className={th}>mm</th>
                  <th className={th}>Ancho (pulg)</th>
                  <th className={th}>mm</th>
                  <th className={th}>Kg/m</th>
                  <th className={th}>Kg/pieza*</th>
                  <th className={th}>pulg²</th>
                  <th className={th}>mm²</th>
                </tr>
              </thead>
              <tbody>
                {soleras.map((r, i) => (
                  <tr key={i} className="border-b border-[#2261AE] hover:bg-[#153460]/50">
                    <td className={tdW}>{r.espesor}</td>
                    <td className={td}>{r.espMm}</td>
                    <td className={tdW}>{r.ancho}</td>
                    <td className={td}>{r.anchoMm}</td>
                    <td className={td}>{r.kgm}</td>
                    <td className={td}>{r.kgpza}</td>
                    <td className={td}>{r.pulg2}</td>
                    <td className={td}>{r.mm2}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="font-[family-name:var(--font-inter)] text-xs text-[#B0C4DE]/60 mt-4">
            *Peso por pieza en tramo de 6.10 metros
          </p>
        </DataTable>

        {/* ═══ Vigas IPS ═══ */}
        <DataTable title="Vigas IPS" id="vigas_ips">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1300px] border-collapse">
              <thead>
                <tr className="border-b-2 border-[#FF7F00]">
                  <th className={th}>Peralte</th>
                  <th className={th}>Kg/m</th>
                  <th className={th}>cm²</th>
                  <th className={th}>Peralte mm</th>
                  <th className={th}>Alma mm</th>
                  <th className={th}>Patín Ancho mm</th>
                  <th className={th}>Patín Esp. mm</th>
                  <th className={th}>I X-X cm⁴</th>
                  <th className={th}>S X-X cm³</th>
                  <th className={th}>r X-X cm</th>
                  <th className={th}>I Y-Y cm⁴</th>
                  <th className={th}>S Y-Y cm³</th>
                  <th className={th}>r Y-Y cm</th>
                </tr>
              </thead>
              <tbody>
                {vigasIPS.map((r, i) => (
                  <tr key={i} className="border-b border-[#2261AE] hover:bg-[#153460]/50">
                    <td className={tdW}>{r.peralte}</td>
                    <td className={td}>{r.kgm}</td>
                    <td className={td}>{r.cm2}</td>
                    <td className={td}>{r.peralteMm}</td>
                    <td className={td}>{r.alma}</td>
                    <td className={td}>{r.patinAncho}</td>
                    <td className={td}>{r.patinEspesor}</td>
                    <td className={td}>{r.ixx}</td>
                    <td className={td}>{r.sxx}</td>
                    <td className={td}>{r.rxx}</td>
                    <td className={td}>{r.iyy}</td>
                    <td className={td}>{r.syy}</td>
                    <td className={td}>{r.ryy}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </DataTable>

        {/* ═══ IPR — Perfil I Rectangular (IR) ═══ */}
        <DataTable title="IPR — Perfil I Rectangular (IR)" id="vigas_ipr">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1400px] border-collapse">
              <thead>
                <tr className="border-b-2 border-[#FF7F00]">
                  <th className={th}>Descripción</th>
                  <th className={th}>lb/pie</th>
                  <th className={th}>kg/m</th>
                  <th className={th}>Área cm²</th>
                  <th className={th}>d mm</th>
                  <th className={th}>tw mm</th>
                  <th className={th}>bf mm</th>
                  <th className={th}>tf mm</th>
                  <th className={th}>I X-X cm⁴</th>
                  <th className={th}>S X-X cm³</th>
                  <th className={th}>r X-X cm</th>
                  <th className={th}>I Y-Y cm⁴</th>
                  <th className={th}>S Y-Y cm³</th>
                  <th className={th}>r Y-Y cm</th>
                </tr>
              </thead>
              <tbody>
                {vigasIPR.map((r, i) => (
                  <tr key={i} className="border-b border-[#2261AE] hover:bg-[#153460]/50">
                    <td className={tdW}>{r.desc}</td>
                    <td className={td}>{r.lb}</td>
                    <td className={td}>{r.kgm}</td>
                    <td className={td}>{r.area}</td>
                    <td className={td}>{r.d}</td>
                    <td className={td}>{r.tw}</td>
                    <td className={td}>{r.bf}</td>
                    <td className={td}>{r.tf}</td>
                    <td className={td}>{r.ixx}</td>
                    <td className={td}>{r.sxx}</td>
                    <td className={td}>{r.rxx}</td>
                    <td className={td}>{r.iyy}</td>
                    <td className={td}>{r.syy}</td>
                    <td className={td}>{r.ryy}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </DataTable>

        {/* Links internos */}
        <section className="py-12 bg-[#153460]">
          <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
            <div className="flex flex-wrap gap-3">
              <Link href="/productos/perfiles-ligeros" className="font-[family-name:var(--font-inter)] text-sm text-[#FF7F00] hover:text-white border border-[#2261AE] hover:border-[#FF7F00]/40 px-4 py-2 transition-colors">
                Ver Perfiles Ligeros
              </Link>
              <Link href="/productos/placa" className="font-[family-name:var(--font-inter)] text-sm text-[#FF7F00] hover:text-white border border-[#2261AE] hover:border-[#FF7F00]/40 px-4 py-2 transition-colors">
                Placa de Acero
              </Link>
              <Link href="/productos/lamina" className="font-[family-name:var(--font-inter)] text-sm text-[#FF7F00] hover:text-white border border-[#2261AE] hover:border-[#FF7F00]/40 px-4 py-2 transition-colors">
                Lámina de Acero
              </Link>
              <Link href="/servicios/corte-laser" className="font-[family-name:var(--font-inter)] text-sm text-[#FF7F00] hover:text-white border border-[#2261AE] hover:border-[#FF7F00]/40 px-4 py-2 transition-colors">
                Corte Láser
              </Link>
              <Link href="/servicios/corte-plasma-cnc" className="font-[family-name:var(--font-inter)] text-sm text-[#FF7F00] hover:text-white border border-[#2261AE] hover:border-[#FF7F00]/40 px-4 py-2 transition-colors">
                Corte Plasma CNC
              </Link>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="perfiles_estructurales_faq" className="py-20 lg:py-28 bg-[#1B4375]">
          <div className="max-w-3xl mx-auto px-6 lg:px-10">
            <h2
              className="font-[family-name:var(--font-barlow)] font-black uppercase leading-tight text-white mb-10"
              style={{ fontSize: "clamp(28px, 4vw, 48px)" }}
            >
              Preguntas frecuentes
            </h2>
            <FaqAccordion items={faqItems} />
          </div>
        </section>

        <ServiceCta
          id="perfiles_estructurales_cta"
          headline="Solicita tu cotización de perfiles estructurales"
        />
      </main>
      <Footer />
    </>
  );
}
