"use client";

import { motion } from "framer-motion";
import { ArrowRight, Scissors, Sparkles, ShoppingBag, CakeSlice } from "lucide-react";
import Image from "next/image";

const services = [
  {
    id: "salao",
    title: "Salão",
    icon: <Scissors size={28} className="text-pink text-glow-pink" />,
    image: "https://images.unsplash.com/photo-1521590832167-7bbc1e0bf373?auto=format&fit=crop&q=80",
    description: "Cortes modernos, colorimetria avançada, mega hair e hidratações com produtos premium.",
    list: ["Corte & Styling", "Coloração & Madeixas", "Tratamentos Capilares"],
    glowColor: "box-glow-pink",
    hoverGlowColor: "hover:box-glow-pink",
    borderColor: "border-pink",
    hoverBorderColor: "hover:border-pink",
    bulletColor: "bg-pink",
  },
  {
    id: "spa",
    title: "Spa",
    icon: <Sparkles size={28} className="text-blue text-glow-blue" />,
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80",
    description: "Massagens relaxantes, limpeza de pele profunda, estética corporal e facial.",
    list: ["Massagem Terapêutica", "Limpeza de Pele", "Estética Avançada"],
    glowColor: "box-glow-blue",
    hoverGlowColor: "hover:box-glow-blue",
    borderColor: "border-blue",
    hoverBorderColor: "hover:border-blue",
    bulletColor: "bg-blue",
  },
  {
    id: "boutique",
    title: "Boutique",
    icon: <ShoppingBag size={28} className="text-pink text-glow-pink" />,
    image: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&q=80",
    description: "Curadoria exclusiva de roupas, acessórios de luxo e cosméticos importados.",
    list: ["Moda Feminina", "Acessórios", "Cosméticos Premium"],
    glowColor: "box-glow-pink",
    hoverGlowColor: "hover:box-glow-pink",
    borderColor: "border-pink",
    hoverBorderColor: "hover:border-pink",
    bulletColor: "bg-pink",
  },
  {
    id: "confeitaria",
    title: "Confeitaria",
    icon: <CakeSlice size={28} className="text-blue text-glow-blue" />,
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80",
    description: "Doces finos, bolos personalizados e um café artesanal inesquecível enquanto cuida de si.",
    list: ["Doces Finos", "Bolos Artísticos", "Café Gourmet"],
    glowColor: "box-glow-blue",
    hoverGlowColor: "hover:box-glow-blue",
    borderColor: "border-blue",
    hoverBorderColor: "hover:border-blue",
    bulletColor: "bg-blue",
  },

];

export default function Services() {
  return (
    <section id="services" className="relative py-24 bg-black overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-pink/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl font-heading font-bold text-white mb-6 uppercase tracking-wider"
          >
            Nossas <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink to-blue text-glow-pink">Especialidades</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-gray-400 max-w-2xl mx-auto text-lg"
          >
            Quatro ambientes criados para proporcionar uma experiência de beleza, bem-estar e luxo acessível.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className={`group flex flex-col bg-[#080808] border border-gray-900 rounded-2xl overflow-hidden ${service.hoverBorderColor} ${service.hoverGlowColor} transition-all duration-500`}
            >
              <div className="h-64 w-full relative overflow-hidden">
                <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors duration-500 z-10" />
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out"
                />
                <div className="absolute top-4 left-4 z-20 bg-black/80 backdrop-blur-md p-3 rounded-xl border border-white/10">
                  {service.icon}
                </div>
              </div>

              <div className="p-8 flex flex-col flex-grow">
                <h3 className="text-2xl font-heading font-bold text-white mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-400 mb-6 flex-grow">{service.description}</p>
                
                <ul className="mb-8 space-y-2">
                  {service.list.map((item, i) => (
                    <li key={i} className="flex items-center text-sm text-gray-300">
                      <div className={`w-1.5 h-1.5 rounded-full mr-3 ${service.bulletColor}`} />
                      {item}
                    </li>
                  ))}
                </ul>

                <a
                  href={`#${service.id}`}
                  className="inline-flex items-center text-white text-sm font-semibold tracking-wide uppercase hover:text-pink transition-colors group/link"
                >
                  Saiba mais
                  <ArrowRight size={16} className="ml-2 transform group-hover/link:translate-x-1 transition-transform" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
