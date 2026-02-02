import React from "react";
import { motion } from "framer-motion";
import { 
  Instagram, 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  ArrowRight,
  ChevronRight,
  Menu,
  X,
  MessageCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const Home = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const treatments = [
    {
      title: "Harmonização Orofacial",
      description: "Conjunto de procedimentos que buscam equilibrar a estética e funcionalidade da face.",
      image: "https://jrvwtmqn.manus.space/assets/icone_harmonizacao_orofacial-DIl3KuCN.png",
      slug: "harmonizacao-orofacial"
    },
    {
      title: "Preenchimento Labial",
      description: "Aplicação de substâncias para aumentar o volume e definir o contorno dos lábios.",
      image: "https://jrvwtmqn.manus.space/assets/icone_preenchimento_labial-Dd4CWuLJ.png",
      slug: "preenchimento-labial"
    },
    {
      title: "Toxina Botulínica",
      description: "Utilizada para suavizar rugas de expressão e tratar bruxismo.",
      image: "https://jrvwtmqn.manus.space/assets/icone_toxina_botulinica-a17kbvCO.png",
      slug: "toxina-botulinica"
    },
    {
      title: "Bichectomia",
      description: "Procedimento que remove parte do coxim gorduroso das bochechas.",
      image: "https://jrvwtmqn.manus.space/assets/icone_bichectomia-CPDPU4Jb.png",
      slug: "bichectomia"
    },
    {
      title: "Bioestimuladores",
      description: "Substâncias que promovem a formação de novo colágeno.",
      image: "https://jrvwtmqn.manus.space/assets/icone_bioestimuladores-BF8s--QH.png",
      slug: "bioestimuladores"
    },
    {
      title: "Fios de PDO",
      description: "Fios para sustentação e rejuvenescimento facial.",
      image: "https://jrvwtmqn.manus.space/assets/icone_fios_pdo-vy421lq1.png",
      slug: "fios-pdo"
    }
  ];

  return (
    <div className="min-h-screen bg-[#FAF9F6] selection:bg-primary/20">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-[#FAF9F6]/80 backdrop-blur-xl border-b border-[#E5E1DA]">
        <div className="container h-24 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 flex items-center justify-center bg-[#4A3728] text-[#FAF9F6] rounded-full text-xl font-serif">MP</div>
            <div className="flex flex-col">
              <span className="text-lg font-serif tracking-widest text-[#4A3728]">MARCELA PUGLISI</span>
              <span className="text-[10px] tracking-[0.3em] text-[#8C7B6E] uppercase">Harmonização Orofacial</span>
            </div>
          </div>

          <div className="hidden lg:flex items-center gap-10 text-[11px] uppercase tracking-[0.2em] font-medium text-[#4A3728]">
            <a href="#home" className="hover:text-[#8C7B6E] transition-colors">Início</a>
            <a href="#sobre" className="hover:text-[#8C7B6E] transition-colors">A Doutora</a>
            <a href="#servicos" className="hover:text-[#8C7B6E] transition-colors">Tratamentos</a>
            <a href="#contato" className="hover:text-[#8C7B6E] transition-colors">Contato</a>
            <Button className="rounded-none bg-[#4A3728] hover:bg-[#3A2B20] text-[#FAF9F6] px-8 h-12 tracking-widest text-[10px]">
              AGENDAR CONSULTA
            </Button>
          </div>

          <button 
            className="lg:hidden text-[#4A3728]"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center pt-24 overflow-hidden">
        <div className="container grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 z-10">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
            >
              <div className="w-20 h-[1px] bg-[#4A3728] mb-8" />
              <h1 className="text-serif text-6xl md:text-8xl mb-8 text-[#4A3728] leading-[0.9] lowercase italic">
                Evidencie a <br />
                <span className="not-italic font-normal block mt-4">beleza</span>
                <span className="text-2xl tracking-[0.4em] uppercase block mt-6 font-sans not-italic text-[#8C7B6E]">de ser você</span>
              </h1>
              <p className="text-lg text-[#6B5E54] mb-12 max-w-sm font-light leading-relaxed">
                Tratamentos personalizados que aliam ciência e arte para proporcionar resultados naturais.
              </p>
              <div className="flex flex-col sm:flex-row gap-6">
                <Button size="lg" className="rounded-none bg-[#4A3728] hover:bg-[#3A2B20] px-10 h-14 tracking-widest text-[11px]">
                  CONHECER TRATAMENTOS
                </Button>
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-7 relative">
            <motion.div 
              className="relative aspect-[4/5] md:aspect-auto md:h-[80vh] overflow-hidden"
              initial={{ opacity: 0, scale: 1.1 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5 }}
            >
              <img 
                src="/attached_assets/images(65)_Original_1770068107621.jpeg" 
                alt="Dra. Marcela Puglisi" 
                className="w-full h-full object-cover grayscale-[20%]"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#FAF9F6] via-transparent to-transparent hidden lg:block" />
            </motion.div>
            
            {/* Decorative Card Float */}
            <motion.div 
              className="absolute -bottom-10 -left-10 bg-white p-8 shadow-2xl hidden md:block max-w-xs border border-[#E5E1DA]"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 1 }}
            >
              <span className="text-[10px] tracking-[0.3em] text-[#8C7B6E] uppercase block mb-4">Experiência & Arte</span>
              <p className="text-[#4A3728] font-serif text-xl italic leading-tight">
                "O segredo da beleza natural está nos detalhes que ninguém percebe, mas todos admiram."
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-32 bg-white border-y border-[#E5E1DA]">
        <div className="container max-w-4xl text-center">
          <span className="text-[11px] tracking-[0.5em] text-[#8C7B6E] uppercase block mb-10">Filosofia</span>
          <h2 className="text-serif text-4xl md:text-5xl text-[#4A3728] leading-tight mb-12 italic">
            Acreditamos na harmonização que preserva sua essência e valoriza seus traços únicos.
          </h2>
          <div className="w-px h-24 bg-[#E5E1DA] mx-auto" />
        </div>
      </section>

      {/* About Section */}
      <section id="sobre" className="py-32 overflow-hidden">
        <div className="container grid lg:grid-cols-2 gap-24 items-center">
          <div className="relative">
            <div className="aspect-[3/4] overflow-hidden border-[15px] border-white shadow-2xl">
              <img 
                src="/attached_assets/Lugar_20250410_074247_0000_Original_1770068107621.png" 
                alt="Dra. Marcela" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -top-12 -right-12 w-48 h-48 border border-[#E5E1DA] -z-10" />
            <div className="absolute -bottom-12 -left-12 w-48 h-48 border border-[#E5E1DA] -z-10" />
          </div>

          <div>
            <span className="text-[11px] tracking-[0.5em] text-[#8C7B6E] uppercase block mb-8">A Doutora</span>
            <h2 className="text-serif text-5xl text-[#4A3728] mb-10 lowercase italic">
              Dra. Marcela Puglisi
            </h2>
            <div className="space-y-8 text-[#6B5E54] font-light leading-relaxed text-lg">
              <p>
                Cirurgiã-dentista graduada pela UNISA, com especializações em Endodontia, Prótese e Harmonização Facial. 
                É membro da Associação Brasileira de Harmonização Orofacial (ABRAHOF) e da Sociedade Brasileira de Toxina Botulínica e Implantes Faciais (SBTI).
              </p>
              <p>
                Apaixonada por rejuvenescer pessoas, ela alia ciência e arte para proporcionar sorrisos harmônicos e naturais, 
                tratando cada paciente de forma individualizada para obter os melhores resultados.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-y-6 mt-16 pt-16 border-t border-[#E5E1DA]">
              {[
                { label: "ABRAHOF", sub: "Associação Brasileira" },
                { label: "SBTI", sub: "Sociedade Brasileira" },
                { label: "ENDODONTIA", sub: "Especialista" },
                { label: "PRÓTESE", sub: "Especialista" }
              ].map((item, i) => (
                <div key={i}>
                  <span className="block text-[#4A3728] font-medium tracking-widest text-xs">{item.label}</span>
                  <span className="block text-[#8C7B6E] text-[10px] uppercase tracking-tighter mt-1">{item.sub}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section id="servicos" className="py-32 bg-[#F5F2ED]">
        <div className="container mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <span className="text-[11px] tracking-[0.5em] text-[#8C7B6E] uppercase block mb-6">Expertise</span>
            <h2 className="text-serif text-5xl text-[#4A3728] lowercase italic">Nossos Tratamentos</h2>
          </div>
          <p className="text-[#6B5E54] max-w-md font-light">
            Procedimentos de alta precisão desenhados para realçar o que você tem de melhor.
          </p>
        </div>

        <div className="container grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#E5E1DA] border border-[#E5E1DA]">
          {treatments.map((service, i) => (
            <motion.div
              key={i}
              whileHover={{ backgroundColor: "#FAF9F6" }}
              className="group p-12 bg-[#F5F2ED] transition-all duration-500"
            >
              <div className="w-12 h-12 mb-10 overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-700">
                <img src={service.image} alt={service.title} className="w-full h-full object-contain" />
              </div>
              <h3 className="text-xl font-serif text-[#4A3728] mb-4 italic lowercase">{service.title}</h3>
              <p className="text-sm text-[#6B5E54] font-light leading-relaxed mb-8">
                {service.description}
              </p>
              <a href={`/tratamento/${service.slug}`} className="text-[10px] tracking-[0.3em] uppercase text-[#4A3728] font-bold border-b border-[#4A3728] pb-1 inline-block hover:text-[#8C7B6E] hover:border-[#8C7B6E] transition-all">
                Explorar detalhes
              </a>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contato" className="py-32">
        <div className="container grid lg:grid-cols-12 gap-24">
          <div className="lg:col-span-5">
            <span className="text-[11px] tracking-[0.5em] text-[#8C7B6E] uppercase block mb-8">Agendamento</span>
            <h2 className="text-serif text-5xl text-[#4A3728] mb-12 lowercase italic leading-tight">
              Dê o primeiro passo para sua <br /> melhor versão.
            </h2>
            
            <div className="space-y-12">
              <div className="flex gap-6 items-start">
                <div className="w-px h-12 bg-[#E5E1DA]" />
                <div>
                  <h4 className="text-[10px] tracking-[0.3em] uppercase text-[#8C7B6E] mb-2">Localização</h4>
                  <p className="text-[#4A3728] font-light">
                    Alameda Sarutaiá, 208<br />
                    Jardim Paulista, São Paulo - SP
                  </p>
                </div>
              </div>
              <div className="flex gap-6 items-start">
                <div className="w-px h-12 bg-[#E5E1DA]" />
                <div>
                  <h4 className="text-[10px] tracking-[0.3em] uppercase text-[#8C7B6E] mb-2">Contato</h4>
                  <p className="text-[#4A3728] font-light">(11) 91628-0110</p>
                  <p className="text-[#4A3728] font-light">contato@marcelapuglisi.com.br</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#F5F2ED] p-12 md:p-20">
            <form className="grid md:grid-cols-2 gap-10">
              <div className="space-y-2">
                <label className="text-[10px] tracking-[0.2em] uppercase text-[#8C7B6E]">Nome Completo</label>
                <input className="w-full bg-transparent border-b border-[#E5E1DA] py-4 focus:border-[#4A3728] outline-none transition-colors font-light" placeholder="Como podemos te chamar?" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] tracking-[0.2em] uppercase text-[#8C7B6E]">WhatsApp</label>
                <input className="w-full bg-transparent border-b border-[#E5E1DA] py-4 focus:border-[#4A3728] outline-none transition-colors font-light" placeholder="(11) 00000-0000" />
              </div>
              <div className="md:col-span-2 space-y-2">
                <label className="text-[10px] tracking-[0.2em] uppercase text-[#8C7B6E]">Mensagem</label>
                <textarea rows={1} className="w-full bg-transparent border-b border-[#E5E1DA] py-4 focus:border-[#4A3728] outline-none transition-colors font-light resize-none" placeholder="Conte-nos brevemente sobre seu interesse" />
              </div>
              <div className="md:col-span-2 pt-10">
                <Button className="w-full rounded-none bg-[#4A3728] hover:bg-[#3A2B20] h-16 tracking-[0.3em] text-[11px] uppercase">
                  SOLICITAR AVALIAÇÃO
                </Button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-[#E5E1DA] bg-white">
        <div className="container flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 flex items-center justify-center bg-[#4A3728] text-white rounded-full text-sm font-serif">MP</div>
            <div className="flex flex-col">
              <span className="text-sm font-serif tracking-[0.2em] text-[#4A3728]">MARCELA PUGLISI</span>
              <span className="text-[9px] tracking-[0.3em] text-[#8C7B6E] uppercase">Estética Avançada</span>
            </div>
          </div>
          
          <div className="flex gap-12 text-[10px] tracking-[0.2em] uppercase text-[#8C7B6E]">
            <a href="https://instagram.com" className="hover:text-[#4A3728] transition-colors flex items-center gap-2">
              <Instagram size={14} /> Instagram
            </a>
            <a href="#" className="hover:text-[#4A3728] transition-colors flex items-center gap-2">
              <MessageCircle size={14} /> WhatsApp
            </a>
          </div>

          <span className="text-[10px] tracking-[0.1em] text-[#8C7B6E] opacity-60">
            © 2026 DRA. MARCELA PUGLISI
          </span>
        </div>
      </footer>
    </div>
  );
};

export default Home;
