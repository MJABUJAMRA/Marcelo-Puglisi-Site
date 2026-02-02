import React from "react";
import { motion } from "framer-motion";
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
  Sparkles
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
      description: "Volume e contorno definidos com naturalidade.",
      image: "https://jrvwtmqn.manus.space/assets/icone_preenchimento_labial-Dd4CWuLJ.png",
      slug: "preenchimento-labial",
      fullText: "O preenchimento labial utiliza ácido hialurônico para devolver volume, projetar o lábio e definir o arco do cupido, sempre respeitando a anatomia individual para evitar resultados artificiais."
    },
    {
      title: "Toxina Botulínica",
      description: "Suavização de rugas e tratamento funcional.",
      image: "https://jrvwtmqn.manus.space/assets/icone_toxina_botulinica-a17kbvCO.png",
      slug: "toxina-botulinica",
      fullText: "Utilizada tanto para fins estéticos (rugas de expressão na testa, pés de galinha) quanto funcionais (bruxismo, cefaleia tensional), proporcionando um aspecto descansado e rejuvenescido."
    },
    {
      title: "Bioestimuladores",
      description: "Produção natural de colágeno para firmeza da pele.",
      image: "https://jrvwtmqn.manus.space/assets/icone_bioestimuladores-BF8s--QH.png",
      slug: "bioestimuladores",
      fullText: "Substâncias injetáveis que estimulam as células do próprio corpo a produzirem colágeno, melhorando a textura da pele, combatendo a flacidez e devolvendo o viço natural."
    },
    {
      title: "Fios de PDO",
      description: "Sustentação e estímulo de colágeno imediato.",
      image: "https://jrvwtmqn.manus.space/assets/icone_fios_pdo-vy421lq1.png",
      slug: "fios-pdo",
      fullText: "Fios absorvíveis que criam um efeito de lifting imediato e estimulam a produção de colágeno a longo prazo, ideais para tratar flacidez leve a moderada."
    },
    {
      title: "Bichectomia",
      description: "Afinamento facial e redução das bochechas.",
      image: "https://jrvwtmqn.manus.space/assets/icone_bichectomia-CPDPU4Jb.png",
      slug: "bichectomia",
      fullText: "Remoção parcial das bolas de Bichat para afinar o rosto e destacar as maçãs, proporcionando um contorno facial mais definido e elegante."
    }
  ];

  return (
    <div className="min-h-screen bg-white selection:bg-[#FDE2D9]">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-white/60 backdrop-blur-md border-b border-[#FDE2D9]/30">
        <div className="container h-24 flex items-center justify-between px-6">
          <div className="flex items-center gap-4">
            <img src="/attached_assets/IMG_1738_1770068010747.jpeg" alt="Logo" className="h-14 w-auto mix-blend-multiply" />
            <div className="flex flex-col border-l border-[#FDE2D9] pl-4">
              <span className="text-sm tracking-[0.4em] font-medium text-[#4A3728] uppercase">Marcela Puglisi</span>
              <span className="text-[9px] tracking-[0.2em] text-[#8C7B6E] uppercase mt-1">Estética Avançada</span>
            </div>
          </div>
          <div className="hidden lg:flex items-center gap-10 text-[10px] uppercase tracking-[0.3em] font-bold text-[#4A3728]">
            <a href="#home" className="hover:text-[#F4A48E] transition-colors">Home</a>
            <a href="#sobre" className="hover:text-[#F4A48E] transition-colors">Sobre</a>
            <a href="#tratamentos" className="hover:text-[#F4A48E] transition-colors">Tratamentos</a>
            <a href="#contato" className="hover:text-[#F4A48E] transition-colors">Contato</a>
            <Button className="rounded-none bg-[#FDE2D9] text-[#4A3728] hover:bg-[#FBD5C8] px-8 h-10 tracking-[0.3em] text-[9px] border-none shadow-none">
              AGENDAR
            </Button>
          </div>
          <button className="lg:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section id="home" className="relative min-h-screen flex items-center pt-24 overflow-hidden bg-[#FAF9F6]">
        <div className="absolute top-0 right-0 w-full h-full opacity-20 pointer-events-none">
          <div className="absolute top-[-10%] right-[-10%] w-[60%] h-[80%] bg-[#FDE2D9] rounded-full blur-[120px]" />
        </div>
        
        <div className="container grid lg:grid-cols-12 gap-12 items-center px-6 relative z-10">
          <div className="lg:col-span-5 order-2 lg:order-1">
            <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1 }}>
              <div className="w-12 h-px bg-[#F4A48E] mb-8" />
              <h1 className="font-serif text-6xl md:text-8xl text-[#4A3728] leading-[0.9] mb-10">
                Evidencie a <br />
                <span className="italic font-light">beleza</span> <br />
                <span className="text-2xl tracking-[0.5em] uppercase font-sans font-light text-[#8C7B6E] block mt-8">de ser você</span>
              </h1>
              <div className="glass-panel p-8 mt-12 max-w-sm">
                <p className="text-[#6B5E54] font-light leading-relaxed text-sm">
                  Tratamentos personalizados que aliam ciência e arte para proporcionar resultados naturais e harmônicos.
                </p>
                <div className="mt-8 flex items-center gap-4 group cursor-pointer">
                  <span className="text-[10px] tracking-[0.3em] uppercase font-bold text-[#4A3728]">Ver Tratamentos</span>
                  <div className="w-10 h-10 rounded-full border border-[#FDE2D9] flex items-center justify-center group-hover:bg-[#FDE2D9] transition-all">
                    <ArrowRight size={14} />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-7 order-1 lg:order-2">
            <motion.div initial={{ opacity: 0, scale: 1.05 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.5 }} className="relative">
              <div className="aspect-[4/5] lg:h-[80vh] overflow-hidden border-[1px] border-[#FDE2D9]/30">
                <img src="/attached_assets/images(65)_Original_1770068107621.jpeg" alt="Dra. Marcela" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-10 -right-10 w-full h-full border border-[#FDE2D9]/20 -z-10" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="sobre" className="py-40 bg-white">
        <div className="container grid lg:grid-cols-2 gap-24 items-center px-6">
          <div className="relative">
            <div className="aspect-[3/4] overflow-hidden border-[20px] border-white shadow-2xl">
              <img src="/attached_assets/Lugar_20250410_074247_0000_Original_1770068107621.png" alt="Sobre" className="w-full h-full object-cover" />
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border border-[#FDE2D9]/20 rounded-full -z-10" />
          </div>
          <div>
            <span className="text-[10px] tracking-[0.5em] text-[#8C7B6E] uppercase block mb-8">A Doutora</span>
            <h2 className="font-serif text-5xl text-[#4A3728] italic mb-10 lowercase">Dra. Marcela Puglisi</h2>
            <div className="space-y-8 text-[#6B5E54] font-light leading-relaxed text-lg">
              <p>Cirurgiã-dentista graduada pela UNISA, com especializações em Endodontia, Prótese e Harmonização Facial.</p>
              <p>Sua prática é definida pela busca incessante do equilíbrio entre saúde e estética, tratando cada paciente de forma individualizada para obter os melhores resultados.</p>
            </div>
            <div className="mt-16 grid grid-cols-2 gap-8 border-t border-[#FDE2D9] pt-12">
              <img src="/attached_assets/IMG_1748_1770068010747.jpeg" alt="Card" className="w-full shadow-md grayscale hover:grayscale-0 transition-all cursor-pointer" />
              <img src="/attached_assets/IMG_1746_1770068010747.jpeg" alt="Branding" className="w-full shadow-md grayscale hover:grayscale-0 transition-all cursor-pointer" />
            </div>
          </div>
        </div>
      </section>

      {/* Treatments */}
      <section id="tratamentos" className="py-40 bg-[#FAF9F6]">
        <div className="container px-6 mb-24 text-center">
          <span className="text-[10px] tracking-[0.5em] text-[#8C7B6E] uppercase block mb-6">Expertise</span>
          <h2 className="font-serif text-6xl text-[#4A3728] italic">Tratamentos</h2>
        </div>
        <div className="container grid md:grid-cols-2 lg:grid-cols-3 gap-10 px-6">
          {treatments.map((t, i) => (
            <div key={i} className="glass-card p-12 flex flex-col items-center text-center">
              <img src={t.image} alt={t.title} className="w-12 h-12 mb-10 opacity-40 mix-blend-multiply" />
              <h3 className="font-serif text-2xl text-[#4A3728] mb-6 italic">{t.title}</h3>
              <p className="text-sm text-[#6B5E54] font-light leading-relaxed mb-10">{t.fullText}</p>
              <div className="mt-auto pt-8 border-t border-[#FDE2D9]/30 w-full">
                <span className="text-[9px] tracking-[0.3em] uppercase font-bold text-[#4A3728]">Saiba mais</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer id="contato" className="bg-[#FAF9F6] pt-40 pb-20 border-t border-[#FDE2D9]/30">
        <div className="container px-6 grid lg:grid-cols-12 gap-24">
          <div className="lg:col-span-5">
            <img src="/attached_assets/IMG_1738_1770068010747.jpeg" alt="Logo" className="h-20 w-auto mb-12 mix-blend-multiply" />
            <div className="space-y-10">
              <div className="flex gap-6 items-start">
                <MapPin size={18} className="text-[#F4A48E] mt-1" />
                <p className="text-lg font-light text-[#4A3728]">Av. Cidade Jardim 427, 7 andar <br /> São Paulo - SP</p>
              </div>
              <div className="flex gap-6 items-start">
                <Phone size={18} className="text-[#F4A48E] mt-1" />
                <p className="text-lg font-light text-[#4A3728]">(11) 91628-0110</p>
              </div>
            </div>
          </div>
          <div className="lg:col-span-7">
            <div className="glass-panel p-12">
              <form className="space-y-8">
                <input className="w-full bg-transparent border-b border-[#FDE2D9] py-4 outline-none font-light placeholder:text-[#8C7B6E]/40" placeholder="Nome Completo" />
                <input className="w-full bg-transparent border-b border-[#FDE2D9] py-4 outline-none font-light placeholder:text-[#8C7B6E]/40" placeholder="WhatsApp" />
                <textarea className="w-full bg-transparent border-b border-[#FDE2D9] py-4 outline-none font-light placeholder:text-[#8C7B6E]/40 resize-none" placeholder="Sua Mensagem" rows={1} />
                <Button className="w-full rounded-none bg-[#FDE2D9] text-[#4A3728] hover:bg-[#FBD5C8] h-16 tracking-[0.4em] text-[10px] uppercase font-bold shadow-none">
                  Enviar Mensagem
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
