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
import { Badge } from "@/components/ui/badge";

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
    <div className="min-h-screen bg-[#FAF9F6] selection:bg-primary/20 font-sans text-[#2C241E]">
      {/* Dynamic Header */}
      <nav className="fixed top-0 w-full z-50 transition-all duration-500 bg-white/40 backdrop-blur-2xl border-b border-[#E5E1DA]/50">
        <div className="container h-24 flex items-center justify-between">
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            className="flex items-center gap-6"
          >
            <div className="w-16 h-16 flex items-center justify-center border-r border-[#4A3728]/20 pr-6 mr-1">
              <img 
                src="/attached_assets/IMG_1738_1770068010747.jpeg" 
                alt="MP Logo" 
                className="w-full h-full object-contain"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-sm tracking-[0.4em] font-medium text-[#4A3728] uppercase">Marcela Puglisi</span>
              <span className="text-[9px] tracking-[0.2em] text-[#8C7B6E] uppercase mt-1">Advanced Aesthetic Medicine</span>
            </div>
          </motion.div>

          <div className="hidden lg:flex items-center gap-12 text-[10px] uppercase tracking-[0.3em] font-bold text-[#4A3728]">
            {["Home", "Sobre", "Tratamentos", "Blog", "Contato"].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-[#8C7B6E] transition-all relative group">
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#8C7B6E] transition-all group-hover:w-full" />
              </a>
            ))}
            <Button className="rounded-none bg-[#4A3728] hover:bg-[#2C241E] text-white px-10 h-12 tracking-[0.3em] text-[9px] border border-[#4A3728]">
              AGENDAR
            </Button>
          </div>

          <button className="lg:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Hero Section - Magazine Style */}
      <section id="home" className="relative min-h-screen flex items-center pt-24">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-[#F5F2ED] -z-10" />
        
        <div className="container grid lg:grid-cols-12 gap-0 items-stretch min-h-[85vh]">
          <div className="lg:col-span-6 flex flex-col justify-center pr-12 py-20">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.2, ease: "circOut" }}
            >
              <Badge className="bg-transparent border-[#4A3728]/20 text-[#8C7B6E] rounded-none px-0 mb-12 tracking-[0.5em] uppercase text-[10px] hover:bg-transparent">
                <Sparkles className="w-3 h-3 mr-2" /> Harmonia & Ciência
              </Badge>
              <h1 className="text-serif text-7xl md:text-9xl text-[#4A3728] leading-[0.85] mb-12">
                Evidencie <br />
                <span className="italic font-light ml-8">a beleza</span> <br />
                <span className="text-3xl tracking-[0.4em] uppercase font-sans font-light text-[#8C7B6E] block mt-8">de ser você</span>
              </h1>
              <div className="flex items-center gap-8 group cursor-pointer mt-8">
                <div className="w-16 h-16 rounded-full border border-[#4A3728] flex items-center justify-center group-hover:bg-[#4A3728] group-hover:text-white transition-all duration-500">
                  <ArrowRight className="w-6 h-6" />
                </div>
                <span className="text-[11px] tracking-[0.3em] uppercase font-bold text-[#4A3728]">Explorar Tratamentos</span>
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-6 relative">
            <motion.div 
              className="w-full h-full overflow-hidden shadow-2xl"
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.5 }}
            >
              <img 
                src="/attached_assets/images(65)_Original_1770068107621.jpeg" 
                alt="Marcela Puglisi" 
                className="w-full h-full object-cover"
              />
            </motion.div>
            
            {/* Overlay Info */}
            <div className="absolute bottom-12 right-12 bg-white/90 backdrop-blur px-8 py-6 border border-[#E5E1DA] hidden md:block">
              <span className="text-[10px] tracking-[0.3em] text-[#8C7B6E] uppercase block mb-2">Dra. Marcela</span>
              <div className="h-px w-12 bg-[#4A3728] mb-4" />
              <p className="font-serif italic text-lg text-[#4A3728]">Especialista em <br />Harmonização Facial</p>
            </div>
          </div>
        </div>
      </section>

      {/* Card Section - Address and Phone */}
      <section className="py-20 bg-white">
        <div className="container grid md:grid-cols-2 gap-12">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative aspect-video overflow-hidden shadow-xl"
          >
            <img 
              src="/attached_assets/IMG_1748_1770068010747.jpeg" 
              alt="Business Card Front" 
              className="w-full h-full object-cover"
            />
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-col justify-center space-y-6"
          >
            <div className="flex items-center gap-4">
              <MapPin className="text-[#8C7B6E] w-6 h-6" />
              <p className="text-lg font-light">Av. Cidade Jardim 427, 7 andar</p>
            </div>
            <div className="flex items-center gap-4">
              <Phone className="text-[#8C7B6E] w-6 h-6" />
              <p className="text-lg font-light">(11) 91628-0110</p>
            </div>
            <div className="pt-6">
              <img 
                src="/attached_assets/IMG_1746_1770068010747.jpeg" 
                alt="Branding" 
                className="w-48 h-auto shadow-md"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Intro Section - Split Content */}
      <section id="sobre" className="py-40 bg-[#F5F2ED]">
        <div className="container grid lg:grid-cols-2 gap-32 items-center">
          <div className="relative order-2 lg:order-1">
             <div className="aspect-[4/5] bg-white p-4 shadow-2xl">
               <img 
                src="/attached_assets/Lugar_20250410_074247_0000_Original_1770068107621.png" 
                alt="Dra. Marcela Profile" 
                className="w-full h-full object-cover"
               />
             </div>
             <div className="absolute -bottom-12 -right-12 w-64 h-64 border border-[#E5E1DA] -z-10" />
          </div>

          <div className="order-1 lg:order-2">
            <span className="text-[11px] tracking-[0.5em] text-[#8C7B6E] uppercase block mb-12">A Especialista</span>
            <h2 className="text-serif text-6xl text-[#4A3728] leading-[0.9] mb-12">
              Dra. Marcela <br /> <span className="italic font-light">Puglisi</span>
            </h2>
            <div className="space-y-10 text-[#6B5E54] font-light leading-relaxed text-lg">
              <p>
                Cirurgiã-dentista graduada pela UNISA, com especializações em Endodontia, Prótese e Harmonização Facial. 
                Sua prática é definida pela busca incessante do equilíbrio entre saúde e estética.
              </p>
              <p>
                Apaixonada por rejuvenescer pessoas, ela alia ciência e arte para proporcionar sorrisos harmônicos e naturais, 
                tratando cada paciente de forma individualizada para obter os melhores resultados.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-12 mt-20 pt-16 border-t border-[#E5E1DA]">
              {["ABRAHOF", "SBTI", "ENDODONTIA", "PRÓTESE"].map((title) => (
                <div key={title} className="group">
                  <span className="text-[10px] tracking-[0.4em] text-[#8C7B6E] group-hover:text-[#4A3728] transition-colors">{title}</span>
                  <div className="h-px w-0 bg-[#4A3728] group-hover:w-full transition-all mt-2" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Treatments Section - Modern Grid */}
      <section id="tratamentos" className="py-40 bg-white">
        <div className="container mb-32">
          <div className="flex flex-col md:flex-row items-end justify-between gap-12">
            <div className="max-w-2xl">
              <span className="text-[11px] tracking-[0.5em] text-[#8C7B6E] uppercase block mb-8">Nossa Expertise</span>
              <h2 className="text-serif text-7xl text-[#4A3728] leading-[0.8] mb-8">Tratamentos <br /> <span className="italic font-light">Exclusivos</span></h2>
            </div>
            <p className="text-[#6B5E54] max-w-sm font-light leading-relaxed pb-4">
              Protocolos personalizados desenvolvidos para realçar sua essência através da medicina estética avançada.
            </p>
          </div>
        </div>

        <div className="container grid md:grid-cols-2 lg:grid-cols-3 gap-16">
          {treatments.map((t, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className="bg-[#F5F2ED] p-12 shadow-sm border border-[#E5E1DA] flex flex-col items-start group"
            >
              <div className="w-16 h-16 mb-12 grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700">
                <img src={t.image} alt={t.title} className="w-full h-full object-contain" />
              </div>
              <h3 className="text-serif text-3xl text-[#4A3728] italic mb-6">{t.title}</h3>
              <p className="text-[#6B5E54] font-light text-sm mb-12 leading-relaxed">
                {t.fullText}
              </p>
              <div className="mt-auto pt-8 border-t border-[#4A3728]/10 w-full flex justify-between items-center">
                <span className="text-[10px] tracking-[0.3em] uppercase font-bold text-[#4A3728]">Ver detalhes</span>
                <ChevronRight className="w-4 h-4 text-[#8C7B6E]" />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Blog Section - Editorial Look */}
      <section id="blog" className="py-40 bg-[#F5F2ED]">
        <div className="container">
          <div className="text-center mb-24">
            <span className="text-[11px] tracking-[0.5em] text-[#8C7B6E] uppercase block mb-8">Diário de Estética</span>
            <h2 className="text-serif text-6xl text-[#4A3728] italic">O Blog</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {[
              { date: "15 Jan 2025", title: "Harmonização Orofacial: O que você precisa saber", excerpt: "Descubra tudo sobre este tratamento revolucionário que está transformando sorrisos." },
              { date: "10 Jan 2025", title: "Cuidados pós-tratamento: Dicas essenciais", excerpt: "Saiba como cuidar da sua pele após os procedimentos para melhores resultados." },
              { date: "05 Jan 2025", title: "Toxina Botulínica: Mitos e verdades", excerpt: "Esclarecemos as principais dúvidas sobre este tratamento popular." }
            ].map((post, i) => (
              <div key={i} className="group cursor-pointer">
                <div className="aspect-[16/9] bg-white mb-8 overflow-hidden shadow-md">
                  <div className="w-full h-full bg-gradient-to-br from-[#E5E1DA] to-[#F5F2ED] flex items-center justify-center">
                    <span className="text-[10px] tracking-[0.4em] text-[#8C7B6E] uppercase">Artigo {i+1}</span>
                  </div>
                </div>
                <span className="text-[10px] tracking-[0.2em] text-[#8C7B6E] uppercase block mb-4">{post.date}</span>
                <h3 className="text-serif text-2xl text-[#4A3728] mb-6 leading-tight group-hover:text-[#8C7B6E] transition-colors italic">{post.title}</h3>
                <p className="text-[#6B5E54] font-light text-sm mb-8 leading-relaxed line-clamp-2">{post.excerpt}</p>
                <div className="flex items-center gap-2 text-[10px] tracking-[0.3em] uppercase font-bold text-[#4A3728]">
                  Ler mais <ArrowRight className="w-3 h-3" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer / Contact */}
      <footer id="contato" className="bg-[#2C241E] text-white pt-40 pb-20 overflow-hidden relative">
        <div className="container grid lg:grid-cols-12 gap-24 relative z-10">
          <div className="lg:col-span-6">
            <h2 className="text-serif text-7xl leading-[0.9] mb-12 italic">
              Vamos conversar <br /> <span className="not-italic font-light">sobre sua beleza?</span>
            </h2>
            <div className="space-y-16 mt-20">
              <div className="flex gap-8 items-start">
                <div className="w-px h-16 bg-white/20" />
                <div>
                  <h4 className="text-[10px] tracking-[0.4em] uppercase text-[#8C7B6E] mb-4">Localização</h4>
                  <p className="text-lg font-light opacity-80">Av. Cidade Jardim 427, 7 andar - São Paulo</p>
                </div>
              </div>
              <div className="flex gap-8 items-start">
                <div className="w-px h-16 bg-white/20" />
                <div>
                  <h4 className="text-[10px] tracking-[0.4em] uppercase text-[#8C7B6E] mb-4">Conecte-se</h4>
                  <p className="text-lg font-light opacity-80">(11) 91628-0110</p>
                  <p className="text-lg font-light opacity-80">contato@marcelapuglisi.com.br</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 bg-white/5 p-12 md:p-20 border border-white/10">
            <form className="space-y-12">
              <div className="space-y-4">
                <label className="text-[10px] tracking-[0.3em] uppercase text-[#8C7B6E]">Seu Nome</label>
                <input className="w-full bg-transparent border-b border-white/20 py-4 focus:border-white outline-none transition-colors font-light placeholder:opacity-20" placeholder="Nome completo" />
              </div>
              <div className="space-y-4">
                <label className="text-[10px] tracking-[0.3em] uppercase text-[#8C7B6E]">WhatsApp</label>
                <input className="w-full bg-transparent border-b border-white/20 py-4 focus:border-white outline-none transition-colors font-light placeholder:opacity-20" placeholder="(11) 00000-0000" />
              </div>
              <div className="space-y-4">
                <label className="text-[10px] tracking-[0.3em] uppercase text-[#8C7B6E]">Sua Mensagem</label>
                <textarea rows={1} className="w-full bg-transparent border-b border-white/20 py-4 focus:border-white outline-none transition-colors font-light resize-none placeholder:opacity-20" placeholder="O que você busca hoje?" />
              </div>
              <Button className="w-full rounded-none bg-white text-[#2C241E] hover:bg-[#FAF9F6] h-20 tracking-[0.5em] text-[10px] uppercase font-bold">
                Enviar Solicitação
              </Button>
            </form>
          </div>
        </div>

        <div className="container mt-40 pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 overflow-hidden">
               <img 
                src="/attached_assets/IMG_1738_1770068010747.jpeg" 
                alt="MP Logo" 
                className="w-full h-full object-contain brightness-0 invert"
              />
            </div>
            <span className="text-[9px] tracking-[0.3em] opacity-40 uppercase">Dra. Marcela Puglisi</span>
          </div>
          
          <div className="flex gap-12 text-[10px] tracking-[0.4em] uppercase font-bold text-[#8C7B6E]">
            <a href="#" className="hover:text-white transition-colors">Instagram</a>
            <a href="#" className="hover:text-white transition-colors">WhatsApp</a>
          </div>

          <span className="text-[9px] tracking-[0.2em] opacity-20 uppercase">
            © 2026 Marcela Puglisi • Estética Avançada
          </span>
        </div>
      </footer>
    </div>
  );
};

export default Home;
