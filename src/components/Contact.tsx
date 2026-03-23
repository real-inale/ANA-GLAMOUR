"use client";

import { motion } from "framer-motion";
import { MessageCircle, MapPin, Phone, Instagram, Facebook } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="relative py-24 bg-[#050505] overflow-hidden">
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-blue/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-pink/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact Info text */}
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-4xl md:text-5xl font-heading font-bold text-white mb-6 uppercase tracking-wider"
            >
              Vamos <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink to-blue text-glow-pink">Conversar</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.2 }}
              className="text-gray-400 mb-10 text-lg leading-relaxed max-w-md"
            >
              Estamos prontos para receber e proporcionar-lhe a melhor experiência. Agende o seu horário ou venha visitar-nos.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="space-y-6"
            >
              <div className="flex items-start">
                <div className="w-12 h-12 bg-[#111] rounded-full flex items-center justify-center flex-shrink-0 border border-gray-800 text-pink">
                  <MapPin size={24} />
                </div>
                <div className="ml-4">
                  <h4 className="text-white font-bold font-heading">Localização</h4>
                  <p className="text-gray-400 mt-1">Av. Principal, Edifício Glamour nº 123<br/>Luanda, Angola</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 bg-[#111] rounded-full flex items-center justify-center flex-shrink-0 border border-gray-800 text-blue">
                  <Phone size={24} />
                </div>
                <div className="ml-4">
                  <h4 className="text-white font-bold font-heading">Ligue-nos</h4>
                  <p className="text-gray-400 mt-1">+244 900 000 000<br/>+244 900 000 001</p>
                </div>
              </div>

              <div className="flex space-x-4 mt-8 pt-6 border-t border-white/10">
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-pink hover:bg-white/10 transition-all">
                  <Instagram size={20} />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-blue hover:bg-white/10 transition-all">
                  <Facebook size={20} />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Contact form and WhatsApp button */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="bg-[#0a0a0a] border border-gray-800 p-8 rounded-3xl"
          >
            <h3 className="text-2xl font-heading font-bold text-white mb-6">Pedir Agendamento</h3>
            
            <form className="space-y-4 mb-8">
              <div>
                <input 
                  type="text" 
                  placeholder="Seu Nome Completo" 
                  className="w-full bg-[#111] border border-gray-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-pink transition-colors focus:box-glow-pink"
                />
              </div>
              <div>
                <select className="w-full bg-[#111] border border-gray-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-pink transition-colors appearance-none focus:box-glow-pink h-[50px]">
                  <option value="" disabled selected hidden>Serviço Desejado</option>
                  <option value="salao">Salão (Corte, Cor, Make)</option>
                  <option value="spa">Spa & Estética</option>
                  <option value="confeitaria">Encomenda Confeitaria</option>
                  <option value="outro">Outro</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <input 
                  type="date" 
                  className="w-full bg-[#111] border border-gray-800 rounded-xl px-4 py-3 text-gray-400 focus:outline-none focus:border-pink transition-colors"
                />
                <input 
                  type="time" 
                  className="w-full bg-[#111] border border-gray-800 rounded-xl px-4 py-3 text-gray-400 focus:outline-none focus:border-pink transition-colors"
                />
              </div>
              <button 
                type="button" 
                className="w-full py-4 rounded-xl font-bold bg-white text-black hover:bg-gray-200 transition-colors mt-2"
              >
                Enviar Pedido
              </button>
            </form>

            <div className="relative flex py-5 items-center">
              <div className="flex-grow border-t border-gray-800"></div>
              <span className="flex-shrink-0 mx-4 text-gray-500 text-sm">OU</span>
              <div className="flex-grow border-t border-gray-800"></div>
            </div>

            <a
              href="https://wa.me/244900000000"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex justify-center items-center gap-2 py-4 rounded-xl font-bold bg-[#25D366] text-white hover:bg-[#20bd5a] transition-colors box-glow-blue" // using green for WA, but with our box glow utility for dynamic effect
            >
              <MessageCircle size={24} />
              Falar Direto no WhatsApp
            </a>
          </motion.div>
        </div>
      </div>
      
      {/* Footer minimal */}
      <footer className="w-full border-t border-white/10 mt-24 pt-8 pb-4 text-center">
        <p className="text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} ANA GLAMOUR. Todos os direitos reservados.
        </p>
      </footer>
    </section>
  );
}
