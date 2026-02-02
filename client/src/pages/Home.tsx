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
    <div className="min-h-screen bg-white selection:bg-[#FDE2D9] font-sans">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-white/70 backdrop-blur-xl border-b border-[#FDE2D9]/20">
        <div className="container h-24 flex items-center justify-between px-6 mx-auto">
          <div className="flex items-center gap-6">
            <img src="/attached_assets/IMG_1738_1770068010747.jpeg" alt="Logo" className="h-14 w-auto mix-blend-multiply" />
            <div className="flex flex-col border-l border-[#FDE2D9] pl-6">
              <span className="text-sm tracking-[0.5em] font-medium text-[#4A3728] uppercase">Marcela Puglisi</span>
              <span className="text-[10px] tracking-[0.3em] text-[#8C7B6E] uppercase mt-1">Estética Avançada</span>
            </div>
          </div>
          <div className="hidden lg:flex items-center gap-14 text-[11px] uppercase tracking-[0.4em] font-bold text-[#4A3728]">
            <a href="#home" className="hover:text-[#F4A48E] transition-all">Home</a>
            <a href="#sobre" className="hover:text-[#F4A48E] transition-all">Sobre</a>
            <a href="#tratamentos" className="hover:text-[#F4A48E] transition-all">Tratamentos</a>
            <a href="#contato" className="hover:text-[#F4A48E] transition-all">Contato</a>
            <Button className="rounded-none bg-[#FDE2D9] text-[#4A3728] hover:bg-[#FBD5C8] px-10 h-11 tracking-[0.4em] text-[10px] border-none shadow-none font-bold">
              AGENDAR
            </Button>
          </div>
          <button className="lg:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section id="home" className="relative min-h-screen flex items-center pt-24 overflow-hidden bg-white">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-[-20%] right-[-10%] w-[70%] h-[100%] bg-[#FDE2D9]/40 rounded-full blur-[150px]" />
          <div className="absolute bottom-[-10%] left-[-5%] w-[40%] h-[60%] bg-[#FDE2D9]/20 rounded-full blur-[100px]" />
        </div>
        
        <div className="container grid lg:grid-cols-12 gap-16 items-center px-6 mx-auto relative z-10">
          <div className="lg:col-span-5 order-2 lg:order-1">
            <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, ease: "easeOut" }}>
              <h1 className="font-serif text-7xl md:text-9xl text-[#4A3728] leading-[0.85] mb-14 text-left">
                Evidencie a <br />
                <span className="italic font-light">beleza</span> <br />
                <span className="text-3xl tracking-[0.6em] uppercase font-sans font-light text-[#8C7B6E] block mt-12">de ser você</span>
              </h1>
              
              <div className="glass-panel p-12 text-left relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-1 h-full bg-[#FDE2D9]" />
                <p className="text-[#6B5E54] font-light leading-relaxed text-base text-justify">
                  Tratamentos personalizados que aliam ciência e arte para proporcionar resultados naturais e harmônicos, respeitando sua individualidade em cada detalhe.
                </p>
                <div className="mt-12 flex items-center gap-6 group cursor-pointer w-fit">
                  <span className="text-[11px] tracking-[0.4em] uppercase font-bold text-[#4A3728]">Conhecer Agora</span>
                  <div className="w-12 h-12 rounded-none border border-[#FDE2D9] flex items-center justify-center group-hover:bg-[#FDE2D9] transition-all duration-500">
                    <ArrowRight size={16} />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-7 order-1 lg:order-2">
            <motion.div initial={{ opacity: 0, scale: 1.02 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.8 }} className="relative">
              <div className="aspect-[4/5] lg:h-[85vh] overflow-hidden border-[1px] border-[#FDE2D9]/40 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.1)]">
                <img src="/attached_assets/images(65)_Original_1770068107621.jpeg" alt="Dra. Marcela" className="w-full h-full object-cover" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="sobre" className="py-48 bg-white overflow-hidden">
        <div className="container grid lg:grid-cols-2 gap-32 items-center px-6 mx-auto">
          <div className="relative">
            <div className="aspect-[3/4] overflow-hidden border-[30px] border-white shadow-[0_50px_100px_-30px_rgba(0,0,0,0.15)] relative z-10">
              <img src="/attached_assets/Lugar_20250410_074247_0000_Original_1770068107621.png" alt="Dra. Marcela" className="w-full h-full object-cover" />
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[130%] h-[130%] border border-[#FDE2D9]/30 rounded-full -z-0" />
          </div>
          <div className="text-left">
            <span className="text-[11px] tracking-[0.6em] text-[#8C7B6E] uppercase block mb-10 font-bold">A Doutora</span>
            <h2 className="font-serif text-6xl text-[#4A3728] italic mb-14 lowercase leading-tight">Dra. Marcela Puglisi</h2>
            <div className="space-y-10 text-[#6B5E54] font-light leading-relaxed text-xl text-justify">
              <p>Cirurgiã-dentista graduada pela UNISA, com especializações em Endodontia, Prótese e Harmonização Facial.</p>
              <p>Sua prática é definida pela busca incessante do equilíbrio entre saúde e estética, tratando cada paciente de forma individualizada para obter os melhores resultados.</p>
            </div>
            <div className="mt-20 grid grid-cols-2 gap-12 pt-16 border-t border-[#FDE2D9]/30">
              <div className="glass-panel p-2">
                <img src="/attached_assets/IMG_1748_1770068010747.jpeg" alt="Card Front" className="w-full grayscale hover:grayscale-0 transition-all duration-700" />
              </div>
              <div className="glass-panel p-2">
                <img src="/attached_assets/IMG_1746_1770068010747.jpeg" alt="Card Back" className="w-full grayscale hover:grayscale-0 transition-all duration-700" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Treatments */}
      <section id="tratamentos" className="py-48 bg-white relative">
        <div className="absolute inset-0 bg-[#FDE2D9]/5 -z-10" />
        <div className="container px-6 mb-32 text-left mx-auto">
          <span className="text-[11px] tracking-[0.6em] text-[#8C7B6E] uppercase block mb-8 font-bold">Nossa Arte</span>
          <h2 className="font-serif text-7xl text-[#4A3728] italic leading-tight">Tratamentos <br /> Exclusivos</h2>
        </div>
        <div className="container grid md:grid-cols-2 lg:grid-cols-3 gap-0 px-6 mx-auto border border-[#FDE2D9]/20">
          {treatments.map((t, i) => (
            <div key={i} className="glass-card p-16 flex flex-col items-start text-left group border-none border-r border-b border-[#FDE2D9]/20">
              <div className="w-14 h-14 mb-14 overflow-hidden mix-blend-multiply opacity-50 group-hover:opacity-100 transition-all duration-700">
                <img src={t.image} alt={t.title} className="w-full h-full object-contain" />
              </div>
              <h3 className="font-serif text-3xl text-[#4A3728] mb-8 italic lowercase">{t.title}</h3>
              <p className="text-base text-[#6B5E54] font-light leading-relaxed mb-14 text-justify">{t.fullText}</p>
              <div className="mt-auto pt-10 border-t border-[#FDE2D9]/30 w-full flex items-center justify-between">
                <span className="text-[10px] tracking-[0.4em] uppercase font-bold text-[#4A3728] group-hover:text-[#F4A48E] transition-colors">Saiba mais</span>
                <ChevronRight size={14} className="text-[#8C7B6E] group-hover:translate-x-2 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <footer id="contato" className="bg-white pt-48 pb-24 border-t border-[#FDE2D9]/20">
        <div className="container px-6 mx-auto grid lg:grid-cols-12 gap-32">
          <div className="lg:col-span-5 text-left">
            <img src="/attached_assets/IMG_1738_1770068010747.jpeg" alt="Logo" className="h-24 w-auto mb-16 mix-blend-multiply" />
            <div className="space-y-14">
              <div className="flex gap-8 items-start">
                <div className="w-px h-16 bg-[#FDE2D9]" />
                <div>
                  <h4 className="text-[11px] tracking-[0.4em] uppercase text-[#8C7B6E] mb-4 font-bold">Localização</h4>
                  <p className="text-xl font-light text-[#4A3728] leading-relaxed">Av. Cidade Jardim 427, 7 andar <br /> Jardim Europa, São Paulo - SP</p>
                </div>
              </div>
              <div className="flex gap-8 items-start">
                <div className="w-px h-16 bg-[#FDE2D9]" />
                <div>
                  <h4 className="text-[11px] tracking-[0.4em] uppercase text-[#8C7B6E] mb-4 font-bold">Fale Conosco</h4>
                  <p className="text-xl font-light text-[#4A3728]">(11) 91628-0110</p>
                  <p className="text-xl font-light text-[#4A3728] mt-2">contato@marcelapuglisi.com.br</p>
                </div>
              </div>
            </div>
          </div>
          <div className="lg:col-span-7">
            <div className="glass-panel p-16 relative">
              <div className="absolute top-0 left-0 w-2 h-full bg-[#FDE2D9]" />
              <form className="space-y-12">
                <div className="space-y-4">
                  <label className="text-[10px] tracking-[0.4em] uppercase text-[#8C7B6E] font-bold">Nome Completo</label>
                  <input className="w-full bg-transparent border-b border-[#FDE2D9] py-4 outline-none font-light placeholder:text-[#8C7B6E]/20 text-lg" placeholder="Seu nome aqui" />
                </div>
                <div className="space-y-4">
                  <label className="text-[10px] tracking-[0.4em] uppercase text-[#8C7B6E] font-bold">WhatsApp</label>
                  <input className="w-full bg-transparent border-b border-[#FDE2D9] py-4 outline-none font-light placeholder:text-[#8C7B6E]/20 text-lg" placeholder="(11) 00000-0000" />
                </div>
                <div className="space-y-4">
                  <label className="text-[10px] tracking-[0.4em] uppercase text-[#8C7B6E] font-bold">Mensagem</label>
                  <textarea className="w-full bg-transparent border-b border-[#FDE2D9] py-4 outline-none font-light placeholder:text-[#8C7B6E]/20 text-lg resize-none" placeholder="O que você busca?" rows={1} />
                </div>
                <Button className="w-full rounded-none bg-[#FDE2D9] text-[#4A3728] hover:bg-[#FBD5C8] h-20 tracking-[0.6em] text-[11px] uppercase font-bold shadow-none transition-all">
                  ENVIAR SOLICITAÇÃO
                </Button>
              </form>
            </div>
          </div>
        </div>
        <div className="container mt-40 px-6 mx-auto flex flex-col md:flex-row justify-between items-center gap-12 pt-16 border-t border-[#FDE2D9]/10">
          <div className="flex gap-12 text-[11px] tracking-[0.4em] uppercase font-bold text-[#8C7B6E]">
            <a href="#" className="hover:text-[#F4A48E] transition-colors">Instagram</a>
            <a href="#" className="hover:text-[#F4A48E] transition-colors">WhatsApp</a>
          </div>
          <span className="text-[10px] tracking-[0.2em] opacity-30 uppercase">© 2026 Marcela Puglisi • Estética Avançada</span>
        </div>
      </footer>
    </div>
  );
};

export default Home;
