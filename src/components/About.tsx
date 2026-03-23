"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="relative py-24 bg-[#050505] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Images Section */}
          <div className="relative h-[600px] w-full">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="absolute top-0 left-0 w-3/4 h-3/4 rounded-2xl overflow-hidden border border-pink/30 z-10"
            >
              <Image
                src="https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&q=80"
                alt="Interior do Salão"
                fill
                className="object-cover"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="absolute bottom-0 right-0 w-2/3 h-2/3 rounded-2xl overflow-hidden border border-blue/30 z-20"
            >
              <Image
                src="https://images.unsplash.com/photo-1600948836101-f9ffda59d250?auto=format&fit=crop&q=80"
                alt="Equipe trabalhando"
                fill
                className="object-cover"
              />
            </motion.div>
            {/* Glow backing */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-pink/10 rounded-full blur-[100px] z-0 pointer-events-none" />
          </div>

          {/* Text Section */}
          <div>
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-pink text-sm font-bold tracking-widest uppercase mb-2"
            >
              A Nossa História
            </motion.h3>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl md:text-5xl font-heading font-bold text-white mb-6 uppercase"
            >
              Muito mais do que <br/> um <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink to-blue">Salão de Beleza</span>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="space-y-6 text-gray-400 text-lg leading-relaxed"
            >
              <p>
                A <strong>ANA GLAMOUR</strong> nasceu do desejo de criar um verdadeiro oásis urbano para a mulher moderna. Não queríamos apenas oferecer serviços estéticos, mas sim proporcionar uma <em>experiência completa de transformação e renovação</em>.
              </p>
              <p>
                A nossa missão é realçar a sua beleza autêntica, num ambiente onde o luxo se encontra com o acolhimento. Desde o momento em que entra até o último gole de café na nossa confeitaria, cada detalhe foi pensado para si.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="grid grid-cols-2 gap-8 mt-10 p-6 bg-white/5 border border-white/10 rounded-2xl"
            >
              <div>
                <h4 className="text-2xl font-heading font-bold text-white mb-2">Visão</h4>
                <p className="text-sm text-gray-400">Ser a referência nº 1 em beleza e lifestyle integrados.</p>
              </div>
              <div>
                <h4 className="text-2xl font-heading font-bold text-white mb-2">Valores</h4>
                <p className="text-sm text-gray-400">Excelência, Inovação, Cuidado e Exclusividade.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
