"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const works = [
  {
    image: "https://images.unsplash.com/photo-1620331311520-246422fd82f9?auto=format&fit=crop&q=80",
    title: "Make Up Premium",
    category: "Salão",
  },
  {
    image: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80",
    title: "Skincare Avançado",
    category: "Spa",
  },
  {
    image: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&q=80",
    title: "Unhas Artísticas",
    category: "Salão",
  },
  {
    image: "https://images.unsplash.com/photo-1550684376-efcbd6e3f031?auto=format&fit=crop&q=80",
    title: "Doces Artesanais",
    category: "Confeitaria",
  },
  {
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80",
    title: "Looks Exclusivos",
    category: "Boutique",
  },
  {
    image: "https://images.unsplash.com/photo-1560869713-7d0a29430803?auto=format&fit=crop&q=80",
    title: "Colorimetria e Corte",
    category: "Salão",
  },
];

export default function Gallery() {
  return (
    <section id="gallery" className="relative py-24 bg-black overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl font-heading font-bold text-white mb-6 uppercase tracking-wider"
          >
            Nossa <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue to-pink text-glow-blue">Galeria</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-gray-400 max-w-2xl mx-auto text-lg"
          >
            Um vislumbre das transformações e momentos inesquecíveis que proporcionamos todos os dias.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {works.map((work, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="relative group h-80 rounded-2xl overflow-hidden cursor-pointer"
            >
              <Image
                src={work.image}
                alt={work.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent transition-opacity duration-300 opacity-80 group-hover:opacity-100" />
              
              <div className="absolute bottom-0 left-0 p-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <span className="text-pink text-xs font-bold uppercase tracking-wider mb-2 block text-glow-pink">
                  {work.category}
                </span>
                <h3 className="text-white text-xl font-heading font-bold">
                  {work.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
