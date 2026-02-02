import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Instagram, 
  MapPin, 
  Phone, 
  Mail, 
  ArrowRight,
  Menu,
  X,
  MessageCircle,
  ChevronRight,
  Sparkles,
  ArrowUpRight,
  Clock,
  Star
} from "lucide-react";
import { Button } from "@/components/ui/button";

const Home = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const treatments = [
    {
      title: "Harmonização Orofacial",
      description: "Equilíbrio entre estética e funcionalidade para um rosto harmônico.",
      image: "https://jrvwtmqn.manus.space/assets/icone_harmonizacao_orofacial-DIl3KuCN.png",
      slug: "harmonizacao-orofacial",
      fullText: "A Harmonização Orofacial é um conjunto de procedimentos estéticos combinados para melhorar a harmonia do rosto, transformando traços e tratando o envelhecimento facial com uma visão holística e individualizada."
    },
    {
      title: "Preenchimento Labial",
      description: "Volume e contorno definidos com ácido hialurônico.",
      image: "https://jrvwtmqn.manus.space/assets/icone_preenchimento_labial-Dd4CWuLJ.png",
      slug: "preenchimento-labial",
      fullText: "O preenchimento labial utiliza ácido hialurônico para devolver volume, projetar o lábio e definir o arco do cupido, sempre respeitando a anatomia individual."
    },
    {
      title: "Toxina Botulínica",
      description: "Suavização de rugas e tratamento funcional.",
      image: "https://jrvwtmqn.manus.space/assets/icone_toxina_botulinica-a17kbvCO.png",
      slug: "toxina-botulinica",
      fullText: "Utilizada tanto para fins estéticos quanto funcionais, proporcionando um aspecto descansado e rejuvenescido."
    },
    {
      title: "Bichectomia",
      description: "Afinamento facial e redução das bochechas.",
      image: "https://jrvwtmqn.manus.space/assets/icone_bichectomia-CPDPU4Jb.png",
      slug: "bichectomia",
      fullText: "Remoção parcial das bolas de Bichat para afinar o rosto e destacar as maçãs."
    },
    {
      title: "Bioestimuladores",
      description: "Produção natural de colágeno para firmeza.",
      image: "https://jrvwtmqn.manus.space/assets/icone_bioestimuladores-BF8s--QH.png",
      slug: "bioestimuladores",
      fullText: "Substâncias que estimulam a formação de novo colágeno, combatendo a flacidez."
    },
    {
      title: "Fios de PDO",
      description: "Sustentação e estímulo de colágeno.",
      image: "https://jrvwtmqn.manus.space/assets/icone_fios_pdo-vy421lq1.png",
      slug: "fios-pdo",
      fullText: "Fios absorvíveis que criam efeito lifting imediato e estimulam colágeno a longo prazo."
    },
    {
      title: "Odontologia Estética",
      description: "Foco na saúde bucal e estética dental.",
      image: "https://jrvwtmqn.manus.space/assets/icone_odontologia-CKhhFgvK.png",
      slug: "odontologia-estetica",
      fullText: "Serviços focados na saúde bucal e estética dental, garantindo um sorriso radiante."
    }
  ];

  const testimonials = [
    {
      name: "Ana Silva",
      treatment: "Harmonização Orofacial",
      text: "Resultado incrível! A Dra. Marcela é muito cuidadosa e atenciosa. Me sinto muito mais confiante."
    }
  ];

  return (
    <div className="min-h-screen bg-white selection:bg-[#FDE2D9] font-sans overflow-x-hidden" style={{ backgroundImage: 'radial-gradient(at 0% 0%, rgba(253, 226, 217, 0.15) 0px, transparent 50%), radial-gradient(at 100% 0%, rgba(253, 226, 217, 0.1) 0px, transparent 50%), radial-gradient(at 100% 100%, rgba(253, 226, 217, 0.15) 0px, transparent 50%), radial-gradient(at 0% 100%, rgba(253, 226, 217, 0.1) 0px, transparent 50%)' }}>
      {/* Dynamic Header */}
      <nav className="fixed top-0 w-full z-50 transition-all duration-500 bg-white/40 backdrop-blur-2xl border-b border-white/20">
        <div className="container h-24 flex items-center justify-between px-6 mx-auto max-w-7xl">
          <a href="/" className="flex items-center gap-6 group cursor-pointer">
            <div className="relative">
              <img src="/attached_assets/IMG_1738_1770068010747.jpeg" alt="Logo" className="h-16 w-auto mix-blend-multiply transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-white/10 blur-xl -z-10 group-hover:bg-[#FDE2D9]/30 transition-all" />
            </div>
            <div className="flex flex-col border-l border-[#FDE2D9]/40 pl-6">
              <span className="text-lg tracking-[0.2em] font-serif font-light text-[#4A3728]">Marcela Puglisi</span>
              <span className="text-[9px] tracking-[0.5em] text-[#8C7B6E] uppercase mt-1 font-bold">Estética Avançada</span>
            </div>
          </a>
          
          <div className="hidden lg:flex items-center gap-12 text-[10px] uppercase tracking-[0.4em] font-bold text-[#4A3728]">
            <a href="#home" className="hover:text-[#F4A48E] transition-all">Início</a>
            <a href="#sobre" className="hover:text-[#F4A48E] transition-all">Sobre</a>
            <a href="#tratamentos" className="hover:text-[#F4A48E] transition-all">Tratamentos</a>
            <a href="#blog" className="hover:text-[#F4A48E] transition-all">Blog</a>
            <a href="#contato" className="hover:text-[#F4A48E] transition-all">Contato</a>
            <Button className="btn-luxury rounded-full px-10 h-12 tracking-[0.3em] text-[9px] font-black border-none text-white uppercase">
              AGENDAR CONSULTA
            </Button>
          </div>

          <button className="lg:hidden p-4 rounded-full bg-[#FDE2D9]/20" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={20} className="text-[#4A3728]" /> : <Menu size={20} className="text-[#4A3728]" />}
          </button>
        </div>
      </nav>

      <section id="home" className="relative min-h-screen flex items-center pt-24 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <motion.div 
            animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
            transition={{ duration: 20, repeat: Infinity }}
            className="absolute top-[-10%] right-[-10%] w-[80%] h-[80%] bg-[#FDE2D9]/30 rounded-full blur-[120px]" 
          />
          <motion.div 
            animate={{ scale: [1, 1.1, 1], x: [0, 50, 0] }}
            transition={{ duration: 15, repeat: Infinity }}
            className="absolute bottom-[-5%] left-[-5%] w-[50%] h-[50%] bg-[#FDE2D9]/20 rounded-full blur-[100px]" 
          />
        </div>

        <div className="container px-6 mx-auto max-w-7xl relative z-10 py-20">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -100 }} 
              whileInView={{ opacity: 1, x: 0 }} 
              transition={{ duration: 1.2, ease: "circOut" }}
              className="relative"
            >
              <div className="mb-8">
                <span className="text-[11px] tracking-[0.8em] uppercase text-[#8C7B6E] font-bold block mb-6 animate-pulse">Estética Orofacial</span>
                <h1 className="font-serif text-8xl md:text-[140px] text-[#4A3728] leading-[0.8] mb-12">
                  Realce sua <br />
                  <span className="italic font-light ml-12 lg:ml-24 inline-block">Beleza</span>
                </h1>
              </div>

              <div className="max-w-md relative">
                <div className="glass-panel p-10 rounded-3xl relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-[#FDE2D9] to-[#F4A48E]" />
                  <p className="text-[#6B5E54] font-light leading-relaxed text-xl mb-10 text-justify">
                    Tratamentos personalizados que aliam ciência e arte para proporcionar resultados naturais e harmônicos, respeitando sua individualidade.
                  </p>
                  <div className="flex gap-4">
                    <Button className="btn-luxury flex-1 h-16 rounded-2xl tracking-[0.2em] text-[9px] font-bold text-white shadow-xl">
                      VER TRATAMENTOS
                    </Button>
                    <Button variant="outline" className="flex-1 h-16 rounded-2xl border-[#FDE2D9] text-[#4A3728] tracking-[0.2em] text-[9px] font-bold hover:bg-[#FDE2D9]/20">
                      SOBRE A DRA.
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }} 
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.5, ease: "circOut" }}
              className="relative flex justify-center"
            >
              <div className="relative group">
                <div className="absolute -inset-10 glass-panel rounded-full blur-3xl opacity-30 group-hover:opacity-50 transition-opacity" />
                <div className="relative aspect-[3/4] w-full max-w-[500px] overflow-hidden rounded-[4rem] shadow-[0_50px_100px_-20px_rgba(74,55,40,0.25)] border-8 border-white/50 backdrop-blur-sm">
                  <img 
                    src="/attached_assets/images(65)_Original_1770068107621.jpeg" 
                    alt="Dra. Marcela Puglisi" 
                    className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#4A3728]/20 to-transparent" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="sobre" className="py-40 bg-white">
        <div className="container px-6 mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-32 items-center">
            <div className="relative">
              <div className="relative aspect-square w-full rounded-full overflow-hidden border-[20px] border-white shadow-2xl">
                 <img 
                    src="/attached_assets/Lugar_20250410_074247_0000_Original_1770068107621.png" 
                    alt="Dra. Marcela Profile" 
                    className="w-full h-full object-cover" 
                 />
              </div>
              <div className="absolute -top-10 -left-10 w-48 h-48 glass-panel rounded-full animate-bounce-slow" />
            </div>

            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="text-left"
            >
              <span className="text-[11px] tracking-[0.8em] text-[#8C7B6E] uppercase font-bold block mb-8">Dra. Marcela Puglisi</span>
              <h2 className="font-serif text-6xl md:text-7xl text-[#4A3728] mb-12 italic leading-tight">Ciência e Arte em Harmonia</h2>
              <div className="space-y-10 text-[#6B5E54] font-light leading-relaxed text-xl text-justify">
                <p>Cirurgiã-dentista graduada pela UNISA, com especializações em Endodontia, Prótese e Harmonização Facial. Membro da ABRAHOF e da SBTI.</p>
                <p>Apaixonada por rejuvenescer pessoas, ela alia ciência e arte para proporcionar sorrisos harmônicos e naturais, tratando cada paciente de forma individualizada para obter os melhores resultados.</p>
              </div>
              <div className="mt-16 grid grid-cols-2 gap-6">
                {["ABRAHOF", "SBTI", "Esp. Endodontia", "Esp. Prótese"].map((cert) => (
                  <div key={cert} className="glass-panel py-4 px-6 rounded-xl flex items-center gap-3">
                    <Sparkles size={14} className="text-[#F4A48E]" />
                    <span className="text-[10px] tracking-[0.2em] font-bold text-[#4A3728] uppercase">{cert}</span>
                  </div>
                ))}
              </div>
              <Button className="btn-luxury mt-16 h-16 px-12 rounded-2xl tracking-[0.3em] text-[10px] font-bold text-white shadow-xl">
                AGENDAR CONSULTA
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="tratamentos" className="py-40 relative">
        <div className="container px-6 mx-auto max-w-7xl">
          <div className="text-center mb-32">
            <span className="text-[11px] tracking-[0.8em] uppercase text-[#8C7B6E] font-bold block mb-4">Excelência</span>
            <h2 className="font-serif text-7xl md:text-8xl text-[#4A3728] mb-4 italic">Nossos Serviços</h2>
            <p className="text-[#8C7B6E] text-lg font-light tracking-widest uppercase">Realce sua beleza natural com segurança</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
            {treatments.map((t, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="glass-card rounded-[3rem] p-12 relative group cursor-pointer overflow-hidden flex flex-col items-center text-center"
              >
                <div className="w-20 h-20 mb-10 overflow-hidden mix-blend-multiply opacity-50 group-hover:opacity-100 transition-all duration-700">
                  <img src={t.image} alt={t.title} className="w-full h-full object-contain" />
                </div>
                <h3 className="font-serif text-3xl text-[#4A3728] mb-6 group-hover:scale-105 transition-transform">{t.title}</h3>
                <p className="text-[#6B5E54] font-light text-base leading-relaxed mb-10">{t.description}</p>
                <a href={`/tratamento/${t.slug}`} className="mt-auto flex items-center gap-4 text-[10px] tracking-[0.3em] uppercase font-bold text-[#F4A48E]">
                  Saiba Mais <ChevronRight size={14} />
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-40 bg-[#FAF9F6]">
        <div className="container px-6 mx-auto max-w-5xl text-center">
          <span className="text-[11px] tracking-[0.8em] uppercase text-[#8C7B6E] font-bold block mb-12">Depoimentos</span>
          {testimonials.map((testi, i) => (
            <div key={i} className="glass-panel p-20 rounded-[4rem] relative">
              <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-20 h-20 rounded-full bg-white shadow-xl flex items-center justify-center">
                <Star size={32} className="text-[#F4A48E] fill-[#F4A48E]" />
              </div>
              <p className="font-serif text-4xl md:text-5xl text-[#4A3728] leading-tight mb-12 italic">"{testi.text}"</p>
              <div className="flex flex-col items-center">
                <span className="text-xl font-serif text-[#4A3728]">{testi.name}</span>
                <span className="text-[10px] tracking-[0.3em] uppercase text-[#8C7B6E] font-bold mt-2">{testi.treatment}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="blog" className="py-40">
        <div className="container px-6 mx-auto max-w-7xl">
          <div className="flex justify-between items-end mb-24">
            <div>
              <span className="text-[11px] tracking-[0.8em] uppercase text-[#8C7B6E] font-bold block mb-4">Editorial</span>
              <h2 className="font-serif text-7xl text-[#4A3728] italic">O Blog</h2>
            </div>
            <a href="/blog" className="text-[11px] tracking-[0.4em] uppercase font-bold text-[#F4A48E] flex items-center gap-4 group">
              Ver Todos <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
            </a>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {[
              { date: "15 Jan 2025", title: "Harmonização Orofacial: O que saber", slug: "harmonizacao-orofacial-guia" },
              { date: "10 Jan 2025", title: "Cuidados pós-tratamento", slug: "cuidados-pos-tratamento" },
              { date: "05 Jan 2025", title: "Toxina Botulínica: Mitos", slug: "toxina-botulinica-mitos" }
            ].map((post, i) => (
              <a key={i} href={`/blog/${post.slug}`} className="glass-card p-12 rounded-[3rem] group">
                <span className="text-[10px] tracking-[0.3em] text-[#8C7B6E] uppercase block mb-6">{post.date}</span>
                <h3 className="font-serif text-3xl text-[#4A3728] mb-8 leading-tight group-hover:text-[#F4A48E] transition-colors">{post.title}</h3>
                <div className="flex items-center gap-4 text-[10px] tracking-[0.3em] uppercase font-bold text-[#4A3728]">
                  Ler Mais <ArrowRight size={14} />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <footer id="contato" className="py-40 bg-white border-t border-[#FDE2D9]/30">
        <div className="container px-6 mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-32">
            <div>
              <span className="text-[11px] tracking-[0.8em] uppercase text-[#8C7B6E] font-bold block mb-8">Agendamento</span>
              <h2 className="font-serif text-7xl text-[#4A3728] mb-16 italic">Entre em Contato</h2>
              <div className="space-y-12">
                <div className="flex gap-8 items-start">
                  <div className="w-14 h-14 rounded-2xl bg-[#FDE2D9]/20 flex items-center justify-center shrink-0">
                    <MapPin size={24} className="text-[#F4A48E]" />
                  </div>
                  <div>
                    <h4 className="text-[10px] tracking-[0.4em] uppercase text-[#8C7B6E] font-bold mb-3">Endereço</h4>
                    <p className="text-2xl font-light text-[#4A3728]">Alameda Sarutaiá, 208 <br /> Jardim Paulista, São Paulo</p>
                  </div>
                </div>
                <div className="flex gap-8 items-start">
                  <div className="w-14 h-14 rounded-2xl bg-[#FDE2D9]/20 flex items-center justify-center shrink-0">
                    <Phone size={24} className="text-[#F4A48E]" />
                  </div>
                  <div>
                    <h4 className="text-[10px] tracking-[0.4em] uppercase text-[#8C7B6E] font-bold mb-3">Telefone</h4>
                    <p className="text-2xl font-light text-[#4A3728]">(11) 91628-0110</p>
                  </div>
                </div>
                <div className="flex gap-8 items-start">
                  <div className="w-14 h-14 rounded-2xl bg-[#FDE2D9]/20 flex items-center justify-center shrink-0">
                    <Clock size={24} className="text-[#F4A48E]" />
                  </div>
                  <div>
                    <h4 className="text-[10px] tracking-[0.4em] uppercase text-[#8C7B6E] font-bold mb-3">Horário</h4>
                    <p className="text-2xl font-light text-[#4A3728]">Seg a Sex: 8h às 18h <br /> Sáb: 8h às 14h</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="glass-panel p-16 rounded-[4rem]">
              <form className="space-y-12">
                <div className="space-y-4">
                  <label className="text-[10px] tracking-[0.4em] uppercase text-[#8C7B6E] font-bold">Nome Completo</label>
                  <input className="w-full bg-transparent border-b border-[#FDE2D9] py-4 outline-none font-light text-xl" />
                </div>
                <div className="space-y-4">
                  <label className="text-[10px] tracking-[0.4em] uppercase text-[#8C7B6E] font-bold">WhatsApp</label>
                  <input className="w-full bg-transparent border-b border-[#FDE2D9] py-4 outline-none font-light text-xl" />
                </div>
                <div className="space-y-4">
                  <label className="text-[10px] tracking-[0.4em] uppercase text-[#8C7B6E] font-bold">Mensagem</label>
                  <textarea className="w-full bg-transparent border-b border-[#FDE2D9] py-4 outline-none font-light text-xl resize-none" rows={1} />
                </div>
                <Button className="btn-luxury w-full h-20 rounded-2xl tracking-[0.4em] text-[11px] font-bold text-white shadow-xl">
                  ENVIAR SOLICITAÇÃO
                </Button>
              </form>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
