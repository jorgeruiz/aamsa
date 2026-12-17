import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ServiceHero } from "@/components/servicios/ServiceHero";
import { ServiceCta } from "@/components/servicios/ServiceCta";
import { FaqAccordion } from "@/components/servicios/FaqAccordion";
import { JsonLd } from "@/components/servicios/JsonLd";

export const metadata: Metadata = {
  title: "Perfiles Ligeros de Acero — PTR, Tubería, Polín, Ángulos | Aamsa",
  description:
    "Venta de perfiles ligeros de acero: PTR cuadrado y rectangular, tubería redonda ASTM A-500, polín montén perfil C, PTR liviano y ángulos. Inventario en Nuevo León.",
  alternates: {
    canonical: "https://aamsa.com/productos/perfiles-ligeros",
  },
  openGraph: {
    title: "Perfiles Ligeros de Acero — PTR, Tubería, Polín, Ángulos | Aamsa",
    description:
      "Venta de perfiles ligeros de acero: PTR cuadrado y rectangular, tubería redonda ASTM A-500, polín montén perfil C, PTR liviano y ángulos. Inventario en Nuevo León.",
    url: "https://aamsa.com/productos/perfiles-ligeros",
    siteName: "Aamsa",
    type: "website",
    locale: "es_MX",
  },
};

const productSchema = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "Perfiles Ligeros de Acero",
  description:
    "PTR cuadrado y rectangular, tubería redonda ASTM A-500, polín montén perfil C, PTR liviano y ángulos laminados en frío. Inventario inmediato en Nuevo León.",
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
    question: "¿Qué tipos de perfiles ligeros manejan?",
    answer:
      "PTR cuadrado y rectangular (HSS), tubería redonda ASTM A-500, polín montén perfil C, PTR liviano y ángulos rectangulares y cuadrados laminados en frío.",
  },
  {
    question: "¿Qué norma cumple la tubería redonda?",
    answer:
      "Nuestra tubería redonda cumple con la norma ASTM A-500 en Grado A, B y C, apta para uso mecánico y estructural.",
  },
  {
    question: "¿Qué calibres de PTR manejan?",
    answer:
      "Manejamos PTR en calibres desde 14 hasta 1/2\" de espesor, en medidas cuadradas desde 3/4\" hasta 6\"×6\" y rectangulares en diversas combinaciones.",
  },
  {
    question: "¿Tienen disponibilidad inmediata?",
    answer:
      "Sí, contamos con inventario para entrega inmediata en la mayoría de medidas y calibres desde nuestra planta en Guadalupe, Nuevo León.",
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

/* ── Propiedades mecánicas ASTM A-500 ── */
const propsMecanicas = [
  { prop: "Esfuerzo de ruptura mín.", gA_lbs: "45,000", gA_kg: "3,164", gB_lbs: "58,000", gB_kg: "4,078", gC_lbs: "62,000", gC_kg: "4,359" },
  { prop: "Esfuerzo de fluencia mín.", gA_lbs: "33,000", gA_kg: "2,320", gB_lbs: "42,000", gB_kg: "2,953", gC_lbs: "46,000", gC_kg: "3,234" },
];

/* ── Tubería Redonda ASTM A-500 — CED 30 ── */
const ced30 = [
  { dn: '1/2"', mm: 13, dPulg: "0.840", dMm: "21.34", tPulg: "0.075", tMm: "1.905", cal: "14", pesoLb: "0.91", pesoKg: "5.46", area: "1.163", inercia: "0.55", modulo: "0.519", radio: "0.69" },
  { dn: '3/4"', mm: 19, dPulg: "1.050", dMm: "26.67", tPulg: "0.075", tMm: "1.905", cal: "14", pesoLb: "1.16", pesoKg: "6.96", area: "1.482", inercia: "1.14", modulo: "0.857", radio: "0.878" },
  { dn: '1"', mm: 25, dPulg: "1.315", dMm: "33.4", tPulg: "0.075", tMm: "1.905", cal: "14", pesoLb: "1.58", pesoKg: "9.36", area: "1.885", inercia: "2.35", modulo: "1.405", radio: "1.116" },
  { dn: '1 1/4"', mm: 32, dPulg: "1.660", dMm: "42.16", tPulg: "0.09", tMm: "2.286", cal: "13", pesoLb: "2.35", pesoKg: "14.1", area: "2.864", inercia: "5.71", modulo: "2.709", radio: "1.412" },
  { dn: '1 1/2"', mm: 38, dPulg: "1.900", dMm: "48.26", tPulg: "0.09", tMm: "2.286", cal: "13", pesoLb: "2.71", pesoKg: "16.26", area: "3.302", inercia: "8.75", modulo: "3.624", radio: "1.627" },
  { dn: '2"', mm: 51, dPulg: "2.375", dMm: "60.33", tPulg: "0.105", tMm: "2.667", cal: "12", pesoLb: "3.96", pesoKg: "23.76", area: "4.831", inercia: "20.12", modulo: "6.67", radio: "2.041" },
  { dn: '2 1/2"', mm: 64, dPulg: "2.875", dMm: "73.03", tPulg: "0.12", tMm: "3.048", cal: "11", pesoLb: "4.84", pesoKg: "29.04", area: "6.967", inercia: "42.58", modulo: "11.662", radio: "2.472" },
  { dn: '3"', mm: 76, dPulg: "3.500", dMm: "88.90", tPulg: "0.12", tMm: "3.048", cal: "11", pesoLb: "6.75", pesoKg: "40.5", area: "6.967", inercia: "78.65", modulo: "17.695", radio: "3.033" },
  { dn: '4"', mm: 102, dPulg: "4.500", dMm: "114.30", tPulg: "0.12", tMm: "3.048", cal: "11", pesoLb: "8.74", pesoKg: "52.44", area: "11.084", inercia: "171.24", modulo: "29.962", radio: "3.93" },
  { dn: '5"', mm: 127, dPulg: "5.000", dMm: "127.00", tPulg: "0.125", tMm: "3.175", cal: '1/8"', pesoLb: "9.69", pesoKg: "58.14", area: "12.351", inercia: "236.87", modulo: "37.303", radio: "4.379" },
  { dn: '6 5/8"', mm: 168, dPulg: "6.625", dMm: "168.30", tPulg: "0.188", tMm: "4.78", cal: '3/16"', pesoLb: "19.23", pesoKg: "115.38", area: "24.528", inercia: "820.30", modulo: "97.495", radio: "5.783" },
];

/* ── Tubería Redonda ASTM A-500 — CED 40 ── */
const ced40 = [
  { dn: '1/2"', mm: 13, dPulg: "0.84", dMm: "21.34", tPulg: "0.109", tMm: "2.769", cal: "12", pesoLb: "1.27", pesoKg: "7.62", area: "1.615", inercia: "0.71", modulo: "0.667", radio: "0.664" },
  { dn: '3/4"', mm: 19, dPulg: "1.05", dMm: "26.67", tPulg: "0.113", tMm: "2.870", cal: "—", pesoLb: "1.68", pesoKg: "10.08", area: "2.146", inercia: "1.54", modulo: "1.156", radio: "0.848" },
  { dn: '1"', mm: 25, dPulg: "1.315", dMm: "33.4", tPulg: "0.133", tMm: "3.378", cal: "10", pesoLb: "2.65", pesoKg: "15.9", area: "3.186", inercia: "3.64", modulo: "2.177", radio: "1.068" },
  { dn: '1 1/4"', mm: 32, dPulg: "1.66", dMm: "42.16", tPulg: "0.135", tMm: "3.429", cal: "10", pesoLb: "3.49", pesoKg: "50.94", area: "4.313", inercia: "8.1", modulo: "3.844", radio: "1.371" },
  { dn: '1 1/2"', mm: 38, dPulg: "1.9", dMm: "48.26", tPulg: "0.145", tMm: "3.683", cal: "9", pesoLb: "4.37", pesoKg: "26.22", area: "5.158", inercia: "12.9", modulo: "5.346", radio: "1.581" },
  { dn: '2"', mm: 51, dPulg: "2.375", dMm: "60.33", tPulg: "0.154", tMm: "3.912", cal: "9", pesoLb: "5.55", pesoKg: "33.3", area: "6.932", inercia: "27.71", modulo: "9.187", radio: "1.999" },
  { dn: '2 1/2"', mm: 64, dPulg: "2.875", dMm: "73.03", tPulg: "0.188", tMm: "4.775", cal: '3/16"', pesoLb: "8.43", pesoKg: "50.58", area: "10.994", inercia: "63.67", modulo: "17.436", radio: "2.406" },
  { dn: '3"', mm: 76, dPulg: "3.5", dMm: "88.9", tPulg: "0.220", tMm: "5.588", cal: "5", pesoLb: "12.25", pesoKg: "73.5", area: "14.377", inercia: "125.58", modulo: "28.253", radio: "2.955" },
  { dn: '4"', mm: 102, dPulg: "4.5", dMm: "114.3", tPulg: "0.220", tMm: "5.585", cal: "5", pesoLb: "15.98", pesoKg: "95.98", area: "20.478", inercia: "301.04", modulo: "52.675", radio: "3.834" },
  { dn: '6 5/8"', mm: 168, dPulg: "6.625", dMm: "168.28", tPulg: "0.280", tMm: "7.112", cal: '9/32"', pesoLb: "29.65", pesoKg: "177.90", area: "36.009", inercia: "1,171.37", modulo: "139.220", radio: "5.704" },
];

/* ── Tubería Redonda ASTM A-500 — PG* ── */
const cedPG = [
  { dn: '1/2"', mm: 13, dPulg: "0.84", dMm: "21.34", tPulg: "0.090", tMm: "2.288", cal: "13", pesoLb: "1.07", pesoKg: "6.42", area: "1.839", inercia: "0.63", modulo: "0.590", radio: "0.678" },
  { dn: '3/4"', mm: 19, dPulg: "1.05", dMm: "26.67", tPulg: "0.095", tMm: "2.413", cal: "13", pesoLb: "1.44", pesoKg: "8.64", area: "1.867", inercia: "1.37", modulo: "1.024", radio: "0.862" },
  { dn: '1"', mm: 25, dPulg: "1.315", dMm: "33.4", tPulg: "0.104", tMm: "2.642", cal: "12", pesoLb: "2", pesoKg: "12", area: "2.553", inercia: "3.04", modulo: "1.821", radio: "1.092" },
  { dn: '1 1/4"', mm: 32, dPulg: "1.66", dMm: "42.18", tPulg: "0.110", tMm: "2.794", cal: "12", pesoLb: "2.71", pesoKg: "16.26", area: "3.456", inercia: "6.73", modulo: "3.192", radio: "1.395" },
  { dn: '1 1/2"', mm: 38, dPulg: "1.9", dMm: "48.26", tPulg: "0.114", tMm: "2.896", cal: "11", pesoLb: "3.24", pesoKg: "19.44", area: "4.127", inercia: "10.66", modulo: "4.417", radio: "1.607" },
  { dn: '2"', mm: 51, dPulg: "2.375", dMm: "60.33", tPulg: "0.120", tMm: "3.048", cal: "11", pesoLb: "4.3", pesoKg: "25.8", area: "5.485", inercia: "22.56", modulo: "7.478", radio: "2.003" },
  { dn: '2 1/2"', mm: 64, dPulg: "2.875", dMm: "73.03", tPulg: "0.145", tMm: "3.683", cal: "9", pesoLb: "6.29", pesoKg: "37.74", area: "6.023", inercia: "48.38", modulo: "13.244", radio: "2.455" },
  { dn: '3"', mm: 76, dPulg: "3.5", dMm: "88.9", tPulg: "0.150", tMm: "3.81", cal: "9", pesoLb: "7.99", pesoKg: "47.94", area: "10.185", inercia: "92.36", modulo: "20.779", radio: "3.011" },
  { dn: '4"', mm: 102, dPulg: "4.5", dMm: "114.3", tPulg: "0.156", tMm: "3.962", cal: "8", pesoLb: "10.77", pesoKg: "64.62", area: "13.735", inercia: "209.29", modulo: "36.621", radio: "3.904" },
  { dn: '5"', mm: 127, dPulg: "5", dMm: "127", tPulg: "0.156", tMm: "3.962", cal: "8", pesoLb: "12.01", pesoKg: "72.06", area: "15.316", inercia: "290.12", modulo: "45.689", radio: "4.325" },
  { dn: '6 1/8"', mm: 159, dPulg: "6.25", dMm: "158.75", tPulg: "0.156", tMm: "3.962", cal: "8", pesoLb: "15.11", pesoKg: "90.66", area: "19.268", inercia: "577.45", modulo: "72.749", radio: "5.474" },
  { dn: '6 5/8"', mm: 168, dPulg: "6.625", dMm: "168.28", tPulg: "0.250", tMm: "6.350", cal: '1/4"', pesoLb: "25.33", pesoKg: "151.98", area: "32.303", inercia: "1,060.33", modulo: "126.024", radio: "5.729" },
];

/* ── PTR Cuadrado (HSS) ── */
const ptrCuadrado = [
  { medida: '3/4"×1"', mm: "20×26", espesor: "0.075", espMm: "1.910", cal: "14", kgm: "1.22", lbpie: "0.83", area: "1.70", inercia: "1.52", modulo: "1.19", radio: "0.95", color: "Azul" },
  { medida: '3/4"×1"', mm: "20×26", espesor: "0.095", espMm: "2.281", cal: "13", kgm: "1.62", lbpie: "1.08", area: "2.07", inercia: "1.75", modulo: "1.38", radio: "0.92", color: "Verde" },
  { medida: '3/4"×1"', mm: "20×26", espesor: "0.133", espMm: "3.378", cal: "10", kgm: "2.10", lbpie: "1.41", area: "2.68", inercia: "2.04", modulo: "1.60", radio: "0.87", color: "Rojo" },
  { medida: '1 1/4"×1 1/4"', mm: "32×32", espesor: "0.075", espMm: "1.910", cal: "14", kgm: "1.71", lbpie: "1.15", area: "2.18", inercia: "3.17", modulo: "1.99", radio: "1.20", color: "Azul" },
  { medida: '1 1/4"×1 1/4"', mm: "32×32", espesor: "0.095", espMm: "2.281", cal: "13", kgm: "2.20", lbpie: "1.48", area: "2.82", inercia: "3.82", modulo: "2.24", radio: "1.18", color: "Azul" },
  { medida: '1 1/4"×1 1/4"', mm: "32×32", espesor: "0.075", espMm: "1.910", cal: "14", kgm: "3.09", lbpie: "1.48", area: "2.56", inercia: "3.71", modulo: "3.05", radio: "1.46", color: "Azul" },
  { medida: '1 1/2"×1 1/2"', mm: "38×38", espesor: "0.110", espMm: "2.794", cal: "12", kgm: "2.94", lbpie: "1.98", area: "3.74", inercia: "7.56", modulo: "3.97", radio: "1.42", color: "Blanco" },
  { medida: '1 1/2"×1 1/2"', mm: "38×38", espesor: "0.125", espMm: "3.175", cal: "11", kgm: "3.17", lbpie: "2.20", area: "4.18", inercia: "8.21", modulo: "4.31", radio: "1.40", color: "Blanco" },
  { medida: '1 1/2"×1 1/2"', mm: "38×38", espesor: "0.154", espMm: "3.861", cal: "9", kgm: "3.39", lbpie: "2.69", area: "5.24", inercia: "14.26", modulo: "4.85", radio: "1.37", color: "Rojo" },
  { medida: '2"×2"', mm: "51×51", espesor: "0.075", espMm: "1.910", cal: "14", kgm: "2.95", lbpie: "1.92", area: "3.63", inercia: "14.26", modulo: "5.62", radio: "1.98", color: "Azul" },
  { medida: '2"×2"', mm: "51×51", espesor: "0.110", espMm: "2.754", cal: "12", kgm: "4.06", lbpie: "2.72", area: "5.16", inercia: "19.43", modulo: "7.65", radio: "1.94", color: "Blanco" },
  { medida: '2"×2"', mm: "51×51", espesor: "0.125", espMm: "3.175", cal: "11", kgm: "4.44", lbpie: "3.09", area: "5.79", inercia: "21.37", modulo: "8.41", radio: "1.92", color: "Verde" },
  { medida: '2"×2"', mm: "51×51", espesor: "0.156", espMm: "3.861", cal: "9", kgm: "5.80", lbpie: "3.78", area: "7.02", inercia: "24.86", modulo: "9.60", radio: "1.88", color: "Verde" },
  { medida: '2"×2"', mm: "51×51", espesor: "0.188", espMm: "4.775", cal: "8", kgm: "5.45", lbpie: "4.52", area: "7.54", inercia: "26.54", modulo: "10.46", radio: "1.85", color: "Rojo" },
  { medida: '2"×2"', mm: "51×51", espesor: "0.250", espMm: "6.350", cal: "2", kgm: "8.05", lbpie: "5.41", area: "9.68", inercia: "30.80", modulo: "12.19", radio: "1.78", color: "Rojo" },
  { medida: '2 1/2"×2 1/2"', mm: "64×64", espesor: "0.125", espMm: "3.175", cal: "11", kgm: "6.10", lbpie: "3.96", area: "7.40", inercia: "44.98", modulo: "13.88", radio: "2.44", color: "Blanco" },
  { medida: '2 1/2"×2 1/2"', mm: "64×64", espesor: "0.141", espMm: "3.861", cal: "9", kgm: "6.47", lbpie: "4.35", area: "8.25", inercia: "48.36", modulo: "15.23", radio: "2.42", color: "Verde" },
  { medida: '2 1/2"×2 1/2"', mm: "64×64", espesor: "0.188", espMm: "4.775", cal: "8", kgm: "8.54", lbpie: "5.68", area: "10.63", inercia: "55.32", modulo: "18.68", radio: "2.36", color: "Rojo" },
  { medida: '2 1/2"×2 1/2"', mm: "64×64", espesor: "0.250", espMm: "6.350", cal: "2", kgm: "10.63", lbpie: "7.11", area: "12.71", inercia: "67.42", modulo: "21.30", radio: "2.31", color: "Azul" },
  { medida: '3"×3"', mm: "76×76", espesor: "0.125", espMm: "3.175", cal: "11", kgm: "8.10", lbpie: "4.75", area: "9.01", inercia: "79.93", modulo: "20.72", radio: "2.96", color: "Blanco" },
  { medida: '3"×3"', mm: "76×76", espesor: "0.156", espMm: "3.861", cal: "9", kgm: "8.96", lbpie: "5.62", area: "11.05", inercia: "94.34", modulo: "24.72", radio: "2.92", color: "Verde" },
  { medida: '3"×3"', mm: "76×76", espesor: "0.188", espMm: "4.775", cal: "8", kgm: "10.24", lbpie: "6.86", area: "13.26", inercia: "106.40", modulo: "28.30", radio: "2.88", color: "Rojo" },
  { medida: '3"×3"', mm: "76×76", espesor: "0.250", espMm: "6.350", cal: "2", kgm: "12.11", lbpie: "8.81", area: "15.08", inercia: "125.29", modulo: "32.94", radio: "2.82", color: "Azul" },
  { medida: '3 1/2"×3 1/2"', mm: "89×89", espesor: "0.125", espMm: "3.175", cal: "11", kgm: "8.33", lbpie: "6.68", area: "13.08", inercia: "154.51", modulo: "34.76", radio: "3.44", color: "Blanco" },
  { medida: '3 1/2"×3 1/2"', mm: "89×89", espesor: "0.156", espMm: "3.861", cal: "9", kgm: "10.24", lbpie: "6.86", area: "13.26", inercia: "128.54", modulo: "28.92", radio: "3.48", color: "Blanco" },
  { medida: '3 1/2"×3 1/2"', mm: "89×89", espesor: "0.188", espMm: "4.775", cal: "6", kgm: "12.14", lbpie: "8.16", area: "15.48", inercia: "179.01", modulo: "40.27", radio: "3.40", color: "Rojo" },
  { medida: '3 1/2"×3 1/2"', mm: "89×89", espesor: "0.250", espMm: "6.350", cal: "2", kgm: "15.83", lbpie: "10.65", area: "19.58", inercia: "225.16", modulo: "45.03", radio: "3.32", color: "Rojo" },
  { medida: '4"×4"', mm: "102×102", espesor: "0.125", espMm: "3.175", cal: "11", kgm: "9.80", lbpie: "6.42", area: "12.34", inercia: "236.16", modulo: "46.49", radio: "4.00", color: "Blanco" },
  { medida: '4"×4"', mm: "102×102", espesor: "0.156", espMm: "3.861", cal: "9", kgm: "11.82", lbpie: "7.94", area: "15.07", inercia: "275.07", modulo: "54.16", radio: "3.96", color: "Rojo" },
  { medida: '4"×4"', mm: "102×102", espesor: "0.188", espMm: "4.775", cal: "6", kgm: "14.04", lbpie: "9.43", area: "17.01", inercia: "341.56", modulo: "67.31", radio: "3.92", color: "Rojo" },
  { medida: '4"×4"', mm: "102×102", espesor: "0.250", espMm: "6.350", cal: "2", kgm: "18.18", lbpie: "12.20", area: "23.16", inercia: "398.86", modulo: "78.50", radio: "3.76", color: "Azul" },
  { medida: '4"×4"', mm: "102×102", espesor: "5/16\"", espMm: "7.930", cal: "—", kgm: "22.07", lbpie: "14.83", area: "28.13", inercia: "449.46", modulo: "87.18", radio: "3.68", color: "—" },
  { medida: '4"×4"', mm: "102×102", espesor: "3/8\"", espMm: "9.530", cal: "—", kgm: "25.70", lbpie: "17.27", area: "32.77", inercia: "512.06", modulo: "100.50", radio: "3.53", color: "—" },
  { medida: '4"×4"', mm: "102×102", espesor: "1/2\"", espMm: "12.710", cal: "—", kgm: "32.19", lbpie: "21.63", area: "41.03", inercia: "198,359", modulo: "105.50", radio: "3.53", color: "—" },
  { medida: '4 1/2"×4 1/2"', mm: "114×114", espesor: "0.125", espMm: "3.175", cal: "11", kgm: "10.38", lbpie: "7.30", area: "13.85", inercia: "362.40", modulo: "49.41", radio: "4.51", color: "Blanco" },
  { medida: '4 1/2"×4 1/2"', mm: "114×114", espesor: "0.156", espMm: "3.861", cal: "9", kgm: "13.40", lbpie: "9.02", area: "17.08", inercia: "342.44", modulo: "59.52", radio: "4.48", color: "Verde" },
  { medida: '4 1/2"×4 1/2"', mm: "114×114", espesor: "0.188", espMm: "4.775", cal: "6", kgm: "18.94", lbpie: "10.71", area: "20.35", inercia: "403.86", modulo: "70.57", radio: "4.44", color: "Rojo" },
  { medida: '4 1/2"×4 1/2"', mm: "114×114", espesor: "0.250", espMm: "6.350", cal: "2", kgm: "20.88", lbpie: "13.50", area: "26.38", inercia: "501.86", modulo: "81.62", radio: "4.36", color: "Azul" },
  { medida: '5"×5"', mm: "127×127", espesor: "0.125", espMm: "3.175", cal: "11", kgm: "12.13", lbpie: "8.15", area: "15.47", inercia: "476.6", modulo: "75.0", radio: "5.03", color: "Blanco" },
  { medida: '5"×5"', mm: "127×127", espesor: "0.156", espMm: "3.861", cal: "9", kgm: "14.95", lbpie: "10.07", area: "19.1", inercia: "555.1", modulo: "88.0", radio: "5.00", color: "Verde" },
  { medida: '5"×5"', mm: "127×127", espesor: "0.188", espMm: "4.775", cal: "6", kgm: "17.86", lbpie: "11.96", area: "22.76", inercia: "705.2", modulo: "111.0", radio: "4.96", color: "Rojo" },
  { medida: '5"×5"', mm: "127×127", espesor: "0.250", espMm: "6.350", cal: "2", kgm: "23.22", lbpie: "15.60", area: "25.01", inercia: "856.6", modulo: "131.4", radio: "4.90", color: "Azul" },
  { medida: '5"×5"', mm: "127×127", espesor: "3/8\"", espMm: "9.530", cal: "—", kgm: "33.29", lbpie: "22.37", area: "42.40", inercia: "1,125.8", modulo: "177.0", radio: "4.57", color: "—" },
  { medida: '5"×5"', mm: "127×127", espesor: "1/2\"", espMm: "12.710", cal: "—", kgm: "42.81", lbpie: "28.43", area: "53.04", inercia: "1,325.8", modulo: "177.0", radio: "4.57", color: "—" },
  { medida: '6"×6"', mm: "152×152", espesor: "3/16\"", espMm: "4.780", cal: "—", kgm: "21.42", lbpie: "14.53", area: "27.55", inercia: "980.5", modulo: "130.0", radio: "5.96", color: "—" },
  { medida: '6"×6"', mm: "152×152", espesor: "1/4\"", espMm: "6.350", cal: "—", kgm: "25.30", lbpie: "19.02", area: "36.10", inercia: "1,291.2", modulo: "169.5", radio: "5.52", color: "—" },
  { medida: '6"×6"', mm: "152×152", espesor: "5/16\"", espMm: "7.930", cal: "—", kgm: "34.73", lbpie: "23.34", area: "44.29", inercia: "1,570.8", modulo: "198.3", radio: "5.77", color: "—" },
  { medida: '6"×6"', mm: "152×152", espesor: "3/8\"", espMm: "9.530", cal: "—", kgm: "40.39", lbpie: "27.48", area: "52.13", inercia: "1,770.8", modulo: "227.8", radio: "5.77", color: "—" },
  { medida: '6"×6"', mm: "152×152", espesor: "1/2\"", espMm: "12.710", cal: "—", kgm: "52.44", lbpie: "35.24", area: "67.10", inercia: "2,102.8", modulo: "275.1", radio: "5.61", color: "—" },
];

/* ── Polín Montén Perfil C — Laminado en frío (CF) ── */
const polinMonten = [
  { desc: '3"×1 1/2"', cal: 14, kg: "2.40", d: 19, t: "0.0747", r: "6.4", area: "3.23", ix: "28", sx: "7.22", rx: "2.92", iy: "7", sy: "2.99", ry: "1.46", x: "14.99", q: "0.98" },
  { desc: '4"×2"', cal: 10, kg: "5.85", d: 19, t: "0.1345", r: "6.4", area: "7.3", ix: "113", sx: "22.15", rx: "3.93", iy: "25", sy: "7.66", ry: "1.84", x: "18.35", q: "1" },
  { desc: '4"×2"', cal: 12, kg: "4.55", d: 19, t: "0.1046", r: "6.4", area: "5.78", ix: "91", sx: "17.86", rx: "3.96", iy: "20", sy: "6.3", ry: "1.88", x: "18.36", q: "0.97" },
  { desc: '4"×2"', cal: 14, kg: "3.29", d: 19, t: "0.0747", r: "6.4", area: "4.19", ix: "67", sx: "13.22", rx: "4", iy: "15", sy: "4.76", ry: "1.92", x: "18.37", q: "0.91" },
  { desc: '5"×2"', cal: 10, kg: "6.56", d: 19, t: "0.1345", r: "6.4", area: "8.17", ix: "192", sx: "30.25", rx: "4.85", iy: "27", sy: "7.89", ry: "1.82", x: "16.58", q: "0.97" },
  { desc: '5"×2"', cal: 12, kg: "5.08", d: 19, t: "0.1046", r: "6.4", area: "6.45", ix: "154", sx: "24.29", rx: "4.89", iy: "22", sy: "6.46", ry: "1.86", x: "16.58", q: "0.92" },
  { desc: '5"×2"', cal: 14, kg: "3.68", d: 19, t: "0.0747", r: "6.4", area: "4.68", ix: "114", sx: "17.9", rx: "4.93", iy: "17", sy: "4.89", ry: "1.89", x: "16.57", q: "0.84" },
  { desc: '6"×2"', cal: 10, kg: "7.38", d: 19, t: "0.1345", r: "6.4", area: "9.04", ix: "298", sx: "39.12", rx: "5.74", iy: "29", sy: "8.06", ry: "1.78", x: "15.15", q: "0.92" },
  { desc: '6"×2"', cal: 12, kg: "5.82", d: 19, t: "0.1046", r: "6.4", area: "7.13", ix: "239", sx: "31.31", rx: "5.79", iy: "24", sy: "6.62", ry: "1.82", x: "15.13", q: "0.86" },
  { desc: '6"×2"', cal: 14, kg: "4.21", d: 19, t: "0.0747", r: "6.4", area: "5.16", ix: "175", sx: "23", rx: "5.83", iy: "18", sy: "4.99", ry: "1.86", x: "15.11", q: "0.77" },
  { desc: '8"×1 1/2"', cal: 10, kg: "7.95", d: 19, t: "0.1345", r: "6.4", area: "9.9", ix: "346", sx: "45.44", rx: "5.91", iy: "50", sy: "11.54", ry: "2.25", x: "19.89", q: "0.93" },
  { desc: '8"×1 1/2"', cal: 12, kg: "6.18", d: 19, t: "0.1046", r: "6.4", area: "7.8", ix: "276", sx: "36.27", rx: "5.95", iy: "41", sy: "9.39", ry: "2.29", x: "19.9", q: "0.87" },
  { desc: '8"×1 1/2"', cal: 14, kg: "4.46", d: 19, t: "0.0747", r: "6.4", area: "5.64", ix: "203", sx: "26.54", rx: "5.99", iy: "31", sy: "7.02", ry: "2.33", x: "19.9", q: "0.79" },
  { desc: '7"×2 1/4"', cal: 10, kg: "9.00", d: 22, t: "0.1345", r: "6.4", area: "11.41", ix: "542", sx: "60.94", rx: "6.89", iy: "72", sy: "14.89", ry: "2.51", x: "21.62", q: "0.88" },
  { desc: '7"×2 1/4"', cal: 12, kg: "6.99", d: 19, t: "0.1046", r: "6.4", area: "8.81", ix: "424", sx: "47.64", rx: "6.93", iy: "55", sy: "11.12", ry: "2.49", x: "20.76", q: "0.82" },
  { desc: '7"×2 1/4"', cal: 14, kg: "5.04", d: 19, t: "0.0747", r: "6.4", area: "6.36", ix: "309", sx: "34.37", rx: "6.97", iy: "41", sy: "8.27", ry: "2.53", x: "20.76", q: "0.74" },
  { desc: '8"×2 1/4"', cal: 10, kg: "9.82", d: 22, t: "0.1345", r: "6.4", area: "12.28", ix: "744", sx: "73.19", rx: "7.78", iy: "75", sy: "15.11", ry: "2.47", x: "20.21", q: "0.83" },
  { desc: '8"×2 1/4"', cal: 12, kg: "7.72", d: 19, t: "0.1046", r: "6.4", area: "9.49", ix: "580", sx: "57.1", rx: "7.82", iy: "57", sy: "11.28", ry: "2.45", x: "19.38", q: "0.77" },
  { desc: '8"×2 1/4"', cal: 14, kg: "5.57", d: 19, t: "0.0747", r: "6.4", area: "6.85", ix: "423", sx: "41.16", rx: "7.86", iy: "42", sy: "8.39", ry: "2.49", x: "19.37", q: "0.69" },
  { desc: '8"×3"', cal: 10, kg: "10.14", d: 22, t: "0.1345", r: "6.4", area: "12.71", ix: "787", sx: "77.45", rx: "7.87", iy: "93", sy: "17.34", ry: "2.71", x: "22.53", q: "0.84" },
  { desc: '8"×3"', cal: 12, kg: "7.89", d: 19, t: "0.1046", r: "6.4", area: "9.98", ix: "625", sx: "61.47", rx: "7.91", iy: "75", sy: "14", ry: "2.74", x: "22.52", q: "0.78" },
  { desc: '8"×3"', cal: 14, kg: "5.63", d: 19, t: "0.0747", r: "6.4", area: "7.09", ix: "448", sx: "42.8", rx: "7.95", iy: "52", sy: "9.62", ry: "2.72", x: "21.67", q: "0.69" },
  { desc: '9"×2 3/4"', cal: 10, kg: "10.52", d: 22, t: "0.1345", r: "6.4", area: "13.15", ix: "985", sx: "86.18", rx: "8.66", iy: "78", sy: "15.29", ry: "2.43", x: "18.99", q: "0.79" },
];

/* ── PTR Liviano ── */
const ptrLiviano = [
  { medida: "3/4", cal: 14, kgm: "1.078", kgpza: "6.47" },
  { medida: "1 × 1", cal: 14, kgm: "1.435", kgpza: "8.61" },
  { medida: "1 1/4", cal: 14, kgm: "1.840", kgpza: "11.04" },
  { medida: "1 1/2", cal: 14, kgm: "2.197", kgpza: "13.18" },
  { medida: "2 × 2", cal: 14, kgm: "2.990", kgpza: "17.94" },
  { medida: "2 1/2", cal: 14, kgm: "3.738", kgpza: "22.43" },
  { medida: "3 × 3", cal: 14, kgm: "4.500", kgpza: "27.00" },
  { medida: "4 × 4", cal: 14, kgm: "6.027", kgpza: "36.16" },
  { medida: "2 × 1", cal: 14, kgm: "2.198", kgpza: "13.19" },
  { medida: "2 1/2 × 1 1/4", cal: 14, kgm: "2.797", kgpza: "16.78" },
  { medida: "2 1/2 × 1 1/2", cal: 14, kgm: "2.990", kgpza: "17.94" },
  { medida: "3 × 1 1/2", cal: 14, kgm: "3.363", kgpza: "20.18" },
  { medida: "4 × 1 1/2", cal: 14, kgm: "4.112", kgpza: "24.67" },
  { medida: "3 × 2", cal: 14, kgm: "3.737", kgpza: "22.42" },
  { medida: "4 × 2", cal: 14, kgm: "4.502", kgpza: "27.01" },
  { medida: "4 × 3", cal: 14, kgm: "5.248", kgpza: "31.49" },
  { medida: "5 × 2", cal: 14, kgm: "5.320", kgpza: "31.92" },
  { medida: "6 × 2", cal: 14, kgm: "6.123", kgpza: "36.74" },
];

/* ── Ángulos Rectangulares ── */
const angulosRect = [
  { perfil: "AR-100", cal: 20, kgm: "0.525", kgpza: "3.15" },
  { perfil: "AR-125", cal: 18, kgm: "0.957", kgpza: "5.74" },
  { perfil: "AR-125", cal: 20, kgm: "0.717", kgpza: "4.30" },
  { perfil: "AR-175", cal: 18, kgm: "1.220", kgpza: "7.32" },
  { perfil: "AR-175", cal: 20, kgm: "0.915", kgpza: "5.49" },
  { perfil: "AR-200", cal: 18, kgm: "1.467", kgpza: "8.80" },
  { perfil: "AR-200", cal: 20, kgm: "1.105", kgpza: "6.63" },
  { perfil: "AR-225", cal: 18, kgm: "1.488", kgpza: "8.93" },
  { perfil: "AR-225", cal: 20, kgm: "1.097", kgpza: "6.58" },
  { perfil: "AR-229", cal: 18, kgm: "1.185", kgpza: "7.11" },
  { perfil: "AR-229", cal: 20, kgm: "0.888", kgpza: "5.33" },
  { perfil: "AR-249", cal: 18, kgm: "1.855", kgpza: "11.13" },
  { perfil: "AR-249", cal: 20, kgm: "1.390", kgpza: "8.34" },
  { perfil: "AR-250", cal: 18, kgm: "1.952", kgpza: "11.71" },
  { perfil: "AR-250", cal: 20, kgm: "1.463", kgpza: "8.78" },
  { perfil: "AR-300", cal: 18, kgm: "2.118", kgpza: "12.71" },
  { perfil: "AR-300", cal: 20, kgm: "1.603", kgpza: "9.62" },
  { perfil: "AR-400", cal: 18, kgm: "2.700", kgpza: "16.20" },
  { perfil: "AR-400", cal: 20, kgm: "2.000", kgpza: "12.00" },
];

/* ── Ángulos Cuadrados ── */
const angulosCuad = [
  { perfil: "AC-050", cal: 18, kgm: "0.468", kgpza: "2.81" },
  { perfil: "AC-050", cal: 20, kgm: "0.352", kgpza: "2.11" },
  { perfil: "AC-075", cal: 18, kgm: "0.667", kgpza: "4.00" },
  { perfil: "AC-075", cal: 20, kgm: "0.525", kgpza: "3.15" },
  { perfil: "AC-100", cal: 16, kgm: "1.170", kgpza: "7.02" },
  { perfil: "AC-100", cal: 18, kgm: "0.933", kgpza: "5.60" },
  { perfil: "AC-100", cal: 20, kgm: "0.717", kgpza: "4.30" },
  { perfil: "AC-125", cal: 16, kgm: "1.480", kgpza: "8.88" },
  { perfil: "AC-125", cal: 18, kgm: "1.210", kgpza: "7.26" },
  { perfil: "AC-125", cal: 20, kgm: "0.910", kgpza: "5.46" },
  { perfil: "AC-150", cal: 16, kgm: "1.790", kgpza: "10.74" },
  { perfil: "AC-150", cal: 18, kgm: "1.467", kgpza: "8.80" },
  { perfil: "AC-150", cal: 20, kgm: "1.098", kgpza: "6.59" },
  { perfil: "AC-175", cal: 18, kgm: "1.708", kgpza: "10.25" },
  { perfil: "AC-175", cal: 20, kgm: "1.282", kgpza: "7.69" },
  { perfil: "AC-200", cal: 16, kgm: "2.387", kgpza: "14.32" },
  { perfil: "AC-200", cal: 18, kgm: "1.952", kgpza: "11.71" },
  { perfil: "AC-200", cal: 20, kgm: "1.463", kgpza: "8.78" },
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

export default function PerfilesLigerosPage() {
  return (
    <>
      <JsonLd data={productSchema} />
      <JsonLd data={faqSchema} />
      <Navbar />
      <main>
        <ServiceHero
          eyebrow="Productos"
          title="Perfiles Ligeros de Acero"
          id="perfiles_ligeros_hero"
          image="/perfiles-ligeros-home.jpeg"
          imageAlt="Perfiles ligeros de acero PTR y tubería en planta Aamsa Nuevo León"
        />

        {/* Intro */}
        <section className="py-16 bg-[#1B4375]">
          <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
            <p className="font-[family-name:var(--font-inter)] text-lg text-[#B0C4DE] leading-relaxed max-w-3xl">
              Contamos con un amplio inventario de perfiles ligeros de acero para construcción, manufactura e industria en general. Manejamos PTR cuadrado y rectangular, tubería redonda ASTM A-500, polín montén perfil C, PTR liviano y ángulos laminados en frío, con disponibilidad inmediata desde nuestra planta en Guadalupe, Nuevo León.
            </p>
          </div>
        </section>

        {/* ═══ Tubería Redonda ASTM A-500 ═══ */}
        <DataTable title="Tubería Redonda para Uso Mecánico ASTM A-500" id="tuberia_redonda">
          {/* Propiedades mecánicas */}
          <h3 className="font-[family-name:var(--font-barlow)] text-lg font-bold uppercase text-white mb-6">
            Propiedades Mecánicas ASTM A-500
          </h3>
          <div className="overflow-x-auto mb-16">
            <table className="w-full min-w-[700px] border-collapse">
              <thead>
                <tr className="border-b-2 border-[#FF7F00]">
                  <th className={th}>Propiedad</th>
                  <th className={th} colSpan={2}>Grado A</th>
                  <th className={th} colSpan={2}>Grado B</th>
                  <th className={th} colSpan={2}>Grado C</th>
                </tr>
                <tr className="border-b border-[#2261AE]">
                  <th className={th}></th>
                  <th className={th}>lbs/pulg²</th>
                  <th className={th}>Kg/cm²</th>
                  <th className={th}>lbs/pulg²</th>
                  <th className={th}>Kg/cm²</th>
                  <th className={th}>lbs/pulg²</th>
                  <th className={th}>Kg/cm²</th>
                </tr>
              </thead>
              <tbody>
                {propsMecanicas.map((r) => (
                  <tr key={r.prop} className="border-b border-[#2261AE] hover:bg-[#153460]/50">
                    <td className={tdW}>{r.prop}</td>
                    <td className={td}>{r.gA_lbs}</td>
                    <td className={td}>{r.gA_kg}</td>
                    <td className={td}>{r.gB_lbs}</td>
                    <td className={td}>{r.gB_kg}</td>
                    <td className={td}>{r.gC_lbs}</td>
                    <td className={td}>{r.gC_kg}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* CED 30 */}
          <h3 className="font-[family-name:var(--font-barlow)] text-lg font-bold uppercase text-white mb-6">
            Tubos para Menores (OC) — CED 30
          </h3>
          <div className="overflow-x-auto mb-16">
            <table className="w-full min-w-[1000px] border-collapse">
              <thead>
                <tr className="border-b-2 border-[#FF7F00]">
                  <th className={th}>Diám. Nominal</th>
                  <th className={th}>mm</th>
                  <th className={th}>D (pulg)</th>
                  <th className={th}>D (mm)</th>
                  <th className={th}>T (pulg)</th>
                  <th className={th}>T (mm)</th>
                  <th className={th}>Cal.</th>
                  <th className={th}>Peso (lb/pie)</th>
                  <th className={th}>Peso (kg/6m)</th>
                  <th className={th}>Área (cm²)</th>
                  <th className={th}>I (cm⁴)</th>
                  <th className={th}>S (cm³)</th>
                  <th className={th}>r (cm)</th>
                </tr>
              </thead>
              <tbody>
                {ced30.map((r) => (
                  <tr key={`${r.dn}-30`} className="border-b border-[#2261AE] hover:bg-[#153460]/50">
                    <td className={tdW}>{r.dn}</td>
                    <td className={td}>{r.mm}</td>
                    <td className={td}>{r.dPulg}</td>
                    <td className={td}>{r.dMm}</td>
                    <td className={td}>{r.tPulg}</td>
                    <td className={td}>{r.tMm}</td>
                    <td className={td}>{r.cal}</td>
                    <td className={td}>{r.pesoLb}</td>
                    <td className={td}>{r.pesoKg}</td>
                    <td className={td}>{r.area}</td>
                    <td className={td}>{r.inercia}</td>
                    <td className={td}>{r.modulo}</td>
                    <td className={td}>{r.radio}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* CED 40 */}
          <h3 className="font-[family-name:var(--font-barlow)] text-lg font-bold uppercase text-white mb-6">
            CED 40
          </h3>
          <div className="overflow-x-auto mb-16">
            <table className="w-full min-w-[1000px] border-collapse">
              <thead>
                <tr className="border-b-2 border-[#FF7F00]">
                  <th className={th}>Diám. Nominal</th>
                  <th className={th}>mm</th>
                  <th className={th}>D (pulg)</th>
                  <th className={th}>D (mm)</th>
                  <th className={th}>T (pulg)</th>
                  <th className={th}>T (mm)</th>
                  <th className={th}>Cal.</th>
                  <th className={th}>Peso (lb/pie)</th>
                  <th className={th}>Peso (kg/6m)</th>
                  <th className={th}>Área (cm²)</th>
                  <th className={th}>I (cm⁴)</th>
                  <th className={th}>S (cm³)</th>
                  <th className={th}>r (cm)</th>
                </tr>
              </thead>
              <tbody>
                {ced40.map((r) => (
                  <tr key={`${r.dn}-40`} className="border-b border-[#2261AE] hover:bg-[#153460]/50">
                    <td className={tdW}>{r.dn}</td>
                    <td className={td}>{r.mm}</td>
                    <td className={td}>{r.dPulg}</td>
                    <td className={td}>{r.dMm}</td>
                    <td className={td}>{r.tPulg}</td>
                    <td className={td}>{r.tMm}</td>
                    <td className={td}>{r.cal}</td>
                    <td className={td}>{r.pesoLb}</td>
                    <td className={td}>{r.pesoKg}</td>
                    <td className={td}>{r.area}</td>
                    <td className={td}>{r.inercia}</td>
                    <td className={td}>{r.modulo}</td>
                    <td className={td}>{r.radio}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* PG* */}
          <h3 className="font-[family-name:var(--font-barlow)] text-lg font-bold uppercase text-white mb-6">
            PG*
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1000px] border-collapse">
              <thead>
                <tr className="border-b-2 border-[#FF7F00]">
                  <th className={th}>Diám. Nominal</th>
                  <th className={th}>mm</th>
                  <th className={th}>D (pulg)</th>
                  <th className={th}>D (mm)</th>
                  <th className={th}>T (pulg)</th>
                  <th className={th}>T (mm)</th>
                  <th className={th}>Cal.</th>
                  <th className={th}>Peso (lb/pie)</th>
                  <th className={th}>Peso (kg/6m)</th>
                  <th className={th}>Área (cm²)</th>
                  <th className={th}>I (cm⁴)</th>
                  <th className={th}>S (cm³)</th>
                  <th className={th}>r (cm)</th>
                </tr>
              </thead>
              <tbody>
                {cedPG.map((r) => (
                  <tr key={`${r.dn}-pg`} className="border-b border-[#2261AE] hover:bg-[#153460]/50">
                    <td className={tdW}>{r.dn}</td>
                    <td className={td}>{r.mm}</td>
                    <td className={td}>{r.dPulg}</td>
                    <td className={td}>{r.dMm}</td>
                    <td className={td}>{r.tPulg}</td>
                    <td className={td}>{r.tMm}</td>
                    <td className={td}>{r.cal}</td>
                    <td className={td}>{r.pesoLb}</td>
                    <td className={td}>{r.pesoKg}</td>
                    <td className={td}>{r.area}</td>
                    <td className={td}>{r.inercia}</td>
                    <td className={td}>{r.modulo}</td>
                    <td className={td}>{r.radio}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </DataTable>

        {/* ═══ PTR Cuadrado ═══ */}
        <DataTable title="PTR — Perfil Tubular Cuadrado (OR) (HSS)" id="ptr_cuadrado">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1100px] border-collapse">
              <thead>
                <tr className="border-b-2 border-[#FF7F00]">
                  <th className={th}>Medida (pulg)</th>
                  <th className={th}>mm</th>
                  <th className={th}>Espesor (pulg)</th>
                  <th className={th}>Esp. (mm)</th>
                  <th className={th}>Cal.</th>
                  <th className={th}>Kg/m</th>
                  <th className={th}>lb/pie</th>
                  <th className={th}>Área (cm²)</th>
                  <th className={th}>I (cm⁴)</th>
                  <th className={th}>S (cm³)</th>
                  <th className={th}>r (cm)</th>
                  <th className={th}>Color</th>
                </tr>
              </thead>
              <tbody>
                {ptrCuadrado.map((r, i) => (
                  <tr key={i} className="border-b border-[#2261AE] hover:bg-[#153460]/50">
                    <td className={tdW}>{r.medida}</td>
                    <td className={td}>{r.mm}</td>
                    <td className={td}>{r.espesor}</td>
                    <td className={td}>{r.espMm}</td>
                    <td className={td}>{r.cal}</td>
                    <td className={td}>{r.kgm}</td>
                    <td className={td}>{r.lbpie}</td>
                    <td className={td}>{r.area}</td>
                    <td className={td}>{r.inercia}</td>
                    <td className={td}>{r.modulo}</td>
                    <td className={td}>{r.radio}</td>
                    <td className={td}>{r.color}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </DataTable>

        {/* ═══ Polín Montén Perfil C ═══ */}
        <DataTable title="Polín Montén Perfil C — Laminado en Frío (CF)" id="polin_monten">
          <p className="font-[family-name:var(--font-inter)] text-[#B0C4DE] leading-relaxed mb-8 max-w-3xl">
            Los procesos de fabricación están vigilados por estrictos controles de calidad a través de diferentes pruebas con el fin de asegurar la resistencia estructural requerida. Los polines cumplen ampliamente con las normas y estándares nacionales e internacionales.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1200px] border-collapse">
              <thead>
                <tr className="border-b-2 border-[#FF7F00]">
                  <th className={th} rowSpan={2}>DxB</th>
                  <th className={th} rowSpan={2}>Cal.</th>
                  <th className={th} rowSpan={2}>Kg/m</th>
                  <th className={th} colSpan={3}>Dimensiones</th>
                  <th className={th} rowSpan={2}>Área (cm²)</th>
                  <th className={th} colSpan={3}>Eje X-X</th>
                  <th className={th} colSpan={4}>Eje Y-Y</th>
                  <th className={th} rowSpan={2}>Q</th>
                </tr>
                <tr className="border-b border-[#2261AE]">
                  <th className={th}>D (mm)</th>
                  <th className={th}>T (pulg)</th>
                  <th className={th}>R (mm)</th>
                  <th className={th}>Ix (cm⁴)</th>
                  <th className={th}>Sx (cm³)</th>
                  <th className={th}>Rx (cm)</th>
                  <th className={th}>Iy (cm⁴)</th>
                  <th className={th}>Sy (cm³)</th>
                  <th className={th}>Ry (cm)</th>
                  <th className={th}>X (mm)</th>
                </tr>
              </thead>
              <tbody>
                {polinMonten.map((r, i) => (
                  <tr key={i} className="border-b border-[#2261AE] hover:bg-[#153460]/50">
                    <td className={tdW}>{r.desc}</td>
                    <td className={td}>{r.cal}</td>
                    <td className={td}>{r.kg}</td>
                    <td className={td}>{r.d}</td>
                    <td className={td}>{r.t}</td>
                    <td className={td}>{r.r}</td>
                    <td className={td}>{r.area}</td>
                    <td className={td}>{r.ix}</td>
                    <td className={td}>{r.sx}</td>
                    <td className={td}>{r.rx}</td>
                    <td className={td}>{r.iy}</td>
                    <td className={td}>{r.sy}</td>
                    <td className={td}>{r.ry}</td>
                    <td className={td}>{r.x}</td>
                    <td className={td}>{r.q}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </DataTable>

        {/* ═══ PTR Liviano ═══ */}
        <DataTable title="PTR Liviano" id="ptr_liviano">
          <div className="overflow-x-auto">
            <table className="w-full max-w-3xl border-collapse">
              <thead>
                <tr className="border-b-2 border-[#FF7F00]">
                  <th className={th}>Medida</th>
                  <th className={th}>Calibre</th>
                  <th className={th}>Kg/m</th>
                  <th className={th}>Kg/pieza</th>
                </tr>
              </thead>
              <tbody>
                {ptrLiviano.map((r) => (
                  <tr key={r.medida} className="border-b border-[#2261AE] hover:bg-[#153460]/50">
                    <td className={tdW}>{r.medida}</td>
                    <td className={td}>{r.cal}</td>
                    <td className={td}>{r.kgm}</td>
                    <td className={td}>{r.kgpza}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </DataTable>

        {/* ═══ Ángulos ═══ */}
        <DataTable title="Ángulos Laminados en Frío" id="angulos">
          {/* Rectangulares */}
          <h3 className="font-[family-name:var(--font-barlow)] text-lg font-bold uppercase text-white mb-6">
            Rectangulares
          </h3>
          <div className="overflow-x-auto mb-16">
            <table className="w-full max-w-3xl border-collapse">
              <thead>
                <tr className="border-b-2 border-[#FF7F00]">
                  <th className={th}>Perfil</th>
                  <th className={th}>Calibre</th>
                  <th className={th}>Kg/m</th>
                  <th className={th}>Kg/pieza</th>
                </tr>
              </thead>
              <tbody>
                {angulosRect.map((r, i) => (
                  <tr key={i} className="border-b border-[#2261AE] hover:bg-[#153460]/50">
                    <td className={tdW}>{r.perfil}</td>
                    <td className={td}>{r.cal}</td>
                    <td className={td}>{r.kgm}</td>
                    <td className={td}>{r.kgpza}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Cuadrados */}
          <h3 className="font-[family-name:var(--font-barlow)] text-lg font-bold uppercase text-white mb-6">
            Cuadrados
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full max-w-3xl border-collapse">
              <thead>
                <tr className="border-b-2 border-[#FF7F00]">
                  <th className={th}>Perfil</th>
                  <th className={th}>Calibre</th>
                  <th className={th}>Kg/m</th>
                  <th className={th}>Kg/pieza</th>
                </tr>
              </thead>
              <tbody>
                {angulosCuad.map((r, i) => (
                  <tr key={i} className="border-b border-[#2261AE] hover:bg-[#153460]/50">
                    <td className={tdW}>{r.perfil}</td>
                    <td className={td}>{r.cal}</td>
                    <td className={td}>{r.kgm}</td>
                    <td className={td}>{r.kgpza}</td>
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
              <Link href="/productos/perfiles-estructurales" className="font-[family-name:var(--font-inter)] text-sm text-[#FF7F00] hover:text-white border border-[#2261AE] hover:border-[#FF7F00]/40 px-4 py-2 transition-colors">
                Ver Perfiles Estructurales
              </Link>
              <Link href="/productos/placa" className="font-[family-name:var(--font-inter)] text-sm text-[#FF7F00] hover:text-white border border-[#2261AE] hover:border-[#FF7F00]/40 px-4 py-2 transition-colors">
                Placa de Acero
              </Link>
              <Link href="/productos/lamina" className="font-[family-name:var(--font-inter)] text-sm text-[#FF7F00] hover:text-white border border-[#2261AE] hover:border-[#FF7F00]/40 px-4 py-2 transition-colors">
                Lámina de Acero
              </Link>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="perfiles_ligeros_faq" className="py-20 lg:py-28 bg-[#1B4375]">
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
          id="perfiles_ligeros_cta"
          headline="Solicita tu cotización de perfiles ligeros"
        />
      </main>
      <Footer />
    </>
  );
}
