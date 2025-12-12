import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'es' | 'en';

interface Translations {
  [key: string]: {
    es: string;
    en: string;
  };
}

const translations: Translations = {
  // Navigation
  home: { es: 'Inicio', en: 'Home' },
  products: { es: 'Productos', en: 'Products' },
  about: { es: 'Nosotros', en: 'About Us' },
  contact: { es: 'Contacto', en: 'Contact' },
  submissions: { es: 'Registros', en: 'Submissions' },
  
  // Hero
  heroTitle1: { es: 'EQUÍPATE PARA', en: 'GEAR UP FOR' },
  heroTitle2: { es: 'RESULTADOS', en: 'PROFESSIONAL' },
  heroTitle3: { es: 'PROFESIONALES', en: 'RESULTS' },
  heroSubtitle: { es: 'Herramientas de calidad profesional para cada trabajo', en: 'Professional quality tools for every job' },
  knowMore: { es: 'SABER MÁS', en: 'KNOW MORE' },
  exploreProducts: { es: 'EXPLORAR PRODUCTOS', en: 'EXPLORE PRODUCTS' },
  
  // Slides
  slide1Title: { es: 'UNA POTENCIA PARA TODO', en: 'ONE POWERS ALL' },
  slide1Subtitle: { es: 'SISTEMA INALÁMBRICO DE IONES DE LITIO 20V', en: '20V LITHIUM-ION CORDLESS SYSTEM' },
  slide2Title: { es: 'SET DE HERRAMIENTAS PROFESIONAL', en: 'PROFESSIONAL TOOL SET' },
  slide2Subtitle: { es: 'DISEÑADO PARA HACER EL TRABAJO', en: 'ENGINEERED TO GET THE JOB DONE' },
  slide3Title: { es: 'HERRAMIENTAS DE MANO', en: 'HAND TOOLS' },
  slide3Subtitle: { es: 'PRECISIÓN Y DURABILIDAD', en: 'PRECISION AND DURABILITY' },
  
  // Categories
  browseCategories: { es: 'EXPLORA NUESTRAS CATEGORÍAS', en: 'BROWSE OUR CATEGORIES' },
  fullRange: { es: 'GAMA COMPLETA DE HERRAMIENTAS PROFESIONALES', en: 'FULL RANGE OF PROFESSIONAL TOOLS' },
  exploreMore: { es: 'EXPLORAR MÁS', en: 'EXPLORE MORE' },
  
  // Category names
  lithiumPlatform: { es: 'PLATAFORMA DE LITIO 20V', en: '20V LITHIUM-ION PLATFORM' },
  toolSet: { es: 'SETS DE HERRAMIENTAS', en: 'TOOL SET' },
  holdingTools: { es: 'HERRAMIENTAS DE SUJECIÓN', en: 'HOLDING TOOLS' },
  cuttingTools: { es: 'HERRAMIENTAS DE CORTE', en: 'CUTTING TOOLS' },
  
  // Products page
  ourProducts: { es: 'NUESTROS PRODUCTOS', en: 'OUR PRODUCTS' },
  productsDesc: { es: 'Descubre nuestra amplia gama de herramientas profesionales', en: 'Discover our wide range of professional tools' },
  viewDetails: { es: 'VER DETALLES', en: 'VIEW DETAILS' },
  
  // About page
  aboutTitle: { es: 'SOBRE NOSOTROS', en: 'ABOUT US' },
  aboutSubtitle: { es: 'Más de 30 años de excelencia en herramientas', en: 'Over 30 years of excellence in tools' },
  ourHistory: { es: 'NUESTRA HISTORIA', en: 'OUR HISTORY' },
  historyText: { es: 'Fundada con la visión de proporcionar herramientas de calidad profesional a precios accesibles, nos hemos convertido en líderes del mercado.', en: 'Founded with the vision of providing professional quality tools at accessible prices, we have become market leaders.' },
  ourMission: { es: 'NUESTRA MISIÓN', en: 'OUR MISSION' },
  missionText: { es: 'Empoderar a profesionales y aficionados con herramientas confiables que impulsen la productividad y la excelencia.', en: 'Empower professionals and enthusiasts with reliable tools that drive productivity and excellence.' },
  ourVision: { es: 'NUESTRA VISIÓN', en: 'OUR VISION' },
  visionText: { es: 'Ser la marca de herramientas preferida globalmente, reconocida por innovación, calidad y servicio excepcional.', en: 'To be the globally preferred tool brand, recognized for innovation, quality, and exceptional service.' },
  
  // Stats
  yearsExperience: { es: 'Años de Experiencia', en: 'Years of Experience' },
  countriesPresence: { es: 'Países con Presencia', en: 'Countries Presence' },
  productsAvailable: { es: 'Productos Disponibles', en: 'Products Available' },
  satisfiedClients: { es: 'Clientes Satisfechos', en: 'Satisfied Clients' },
  
  // Contact page
  contactTitle: { es: 'CONTÁCTANOS', en: 'CONTACT US' },
  contactSubtitle: { es: 'Estamos aquí para ayudarte', en: 'We are here to help you' },
  yourName: { es: 'Tu Nombre', en: 'Your Name' },
  yourEmail: { es: 'Tu Email', en: 'Your Email' },
  yourPhone: { es: 'Tu Teléfono', en: 'Your Phone' },
  yourCompany: { es: 'Tu Empresa', en: 'Your Company' },
  yourMessage: { es: 'Tu Mensaje', en: 'Your Message' },
  sendMessage: { es: 'ENVIAR MENSAJE', en: 'SEND MESSAGE' },
  messageSent: { es: '¡Mensaje enviado correctamente!', en: 'Message sent successfully!' },
  
  // Footer
  footerDesc: { es: 'Herramientas profesionales de calidad para cada trabajo.', en: 'Professional quality tools for every job.' },
  quickLinks: { es: 'Enlaces Rápidos', en: 'Quick Links' },
  followUs: { es: 'Síguenos', en: 'Follow Us' },
  allRightsReserved: { es: 'Todos los derechos reservados', en: 'All rights reserved' },
  
  // Submissions page
  submissionsTitle: { es: 'REGISTROS DE CONTACTO', en: 'CONTACT SUBMISSIONS' },
  submissionsDesc: { es: 'Lista de mensajes recibidos', en: 'List of received messages' },
  noSubmissions: { es: 'No hay registros aún', en: 'No submissions yet' },
  name: { es: 'Nombre', en: 'Name' },
  email: { es: 'Email', en: 'Email' },
  phone: { es: 'Teléfono', en: 'Phone' },
  company: { es: 'Empresa', en: 'Company' },
  message: { es: 'Mensaje', en: 'Message' },
  date: { es: 'Fecha', en: 'Date' },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('es');

  const t = (key: string): string => {
    return translations[key]?.[language] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
