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
import { Card, CardContent } from "@/components/ui/card";
import { 
  Accordion, 
  AccordionContent, 
  AccordionItem, 
  AccordionTrigger 
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";

const Home = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const treatments = [
    {
      title: "Harmonização Orofacial",
      description: "Conjunto de procedimentos que buscam equilibrar a estética e funcionalidade da face.",
      image: "https://jrvwtmqn.manus.space/assets/icone_harmonizacao_orofacial-DIl3KuCN.png",
      dataId: "service-harmonizacao"
    },
    {
      title: "Preenchimento Labial",
      description: "Aplicação de substâncias para aumentar o volume e definir o contorno dos lábios.",
      image: "https://jrvwtmqn.manus.space/assets/icone_preenchimento_labial-Dd4CWuLJ.png",
      dataId: "service-preenchimento"
    },
    {
      title: "Toxina Botulínica",
      description: "Utilizada para suavizar rugas de expressão e tratar bruxismo.",
      image: "https://jrvwtmqn.manus.space/assets/icone_toxina_botulinica-a17kbvCO.png",
      dataId: "service-toxina"
    },
    {
      title: "Bichectomia",
      description: "Procedimento que remove parte do coxim gorduroso das bochechas.",
      image: "https://jrvwtmqn.manus.space/assets/icone_bichectomia-CPDPU4Jb.png",
      dataId: "service-bichectomia"
    },
    {
      title: "Bioestimuladores",
      description: "Substâncias que promovem a formação de novo colágeno.",
      image: "https://jrvwtmqn.manus.space/assets/icone_bioestimuladores-BF8s--QH.png",
      dataId: "service-bioestimuladores"
    },
    {
      title: "Fios de PDO",
      description: "Fios para sustentação e rejuvenescimento facial.",
      image: "https://jrvwtmqn.manus.space/assets/icone_fios_pdo-vy421lq1.png",
      dataId: "service-fios"
    }
  ];

  return (
    <div className="min-h-screen bg-background selection:bg-primary/20">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b">
        <div className="container h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-display text-2xl font-semibold text-primary">MP</span>
            <div className="hidden md:flex flex-col border-l pl-3 ml-1 border-border/50">
              <span className="text-sm font-medium leading-none tracking-tight">MARCELA</span>
              <span className="text-[10px] hairline opacity-60">PUGLISI</span>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#home" className="hover:text-primary transition-colors">Início</a>
            <a href="#sobre" className="hover:text-primary transition-colors">Dra. Marcela</a>
            <a href="#servicos" className="hover:text-primary transition-colors">Tratamentos</a>
            <a href="#contato" className="hover:text-primary transition-colors">Contato</a>
            <Button className="rounded-full px-6" data-testid="button-header-cta">
              Agendar Consulta
            </Button>
          </div>

          <button 
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative pt-32 pb-20 overflow-hidden">
        <div className="container grid md:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Badge variant="secondary" className="mb-6 rounded-full px-4 py-1 text-xs hairline">
              Harmonização Orofacial
            </Badge>
            <h1 className="text-display text-5xl md:text-7xl mb-6 text-foreground leading-[1.1]">
              Realce sua <br />
              <span className="italic text-primary">Beleza Natural</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-10 max-w-md leading-relaxed">
              Tratamentos personalizados que aliam ciência e arte para proporcionar resultados naturais e harmônicos, respeitando sua individualidade.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="rounded-full px-8 gap-2" data-testid="button-hero-primary">
                Agendar Consulta <ArrowRight className="w-4 h-4" />
              </Button>
              <Button size="lg" variant="outline" className="rounded-full px-8" data-testid="button-hero-secondary">
                Ver Tratamentos
              </Button>
            </div>
          </motion.div>

          <motion.div 
            className="relative"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden lux-ring group">
              <img 
                src="/attached_assets/images(65)_Original_1770068107621.jpeg" 
                alt="Dra. Marcela Puglisi" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
            </div>
            
            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-accent/20 rounded-full blur-3xl -z-10" />
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-primary/10 rounded-full blur-2xl -z-10" />
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="sobre" className="py-24 bg-secondary/30">
        <div className="container grid md:grid-cols-2 gap-16 items-center">
          <div className="order-2 md:order-1 relative">
            <div className="aspect-[3/4] rounded-3xl overflow-hidden lux-card border-none">
              <img 
                src="/attached_assets/Lugar_20250410_074247_0000_Original_1770068107621.png" 
                alt="Dra. Marcela" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="order-1 md:order-2">
            <h2 className="text-display text-4xl mb-8 leading-tight">
              Dra. Marcela Puglisi
            </h2>
            <div className="space-y-6 text-muted-foreground leading-relaxed">
              <p>
                Cirurgiã-dentista graduada pela UNISA, com especializações em Endodontia, Prótese e Harmonização Facial. 
                É membro da Associação Brasileira de Harmonização Orofacial (ABRAHOF) e da Sociedade Brasileira de Toxina Botulínica e Implantes Faciais (SBTI).
              </p>
              <p>
                Apaixonada por rejuvenescer pessoas, ela alia ciência e arte para proporcionar sorrisos harmônicos e naturais, 
                tratando cada paciente de forma individualizada para obter os melhores resultados.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-12">
              {["ABRAHOF", "SBTI", "Especialista em Endodontia", "Especialista em Prótese"].map((tag, i) => (
                <div key={i} className="flex items-center gap-2 text-sm">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                  {tag}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="servicos" className="py-24">
        <div className="container text-center mb-16">
          <Badge variant="outline" className="mb-4 rounded-full px-4 py-1 text-xs hairline">
            Procedimentos
          </Badge>
          <h2 className="text-display text-4xl md:text-5xl mb-6">Nossos Serviços</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Tratamentos especializados para realçar sua beleza natural com segurança e excelência
          </p>
        </div>

        <div className="container grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {treatments.map((service, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -5 }}
              className="group p-8 rounded-3xl bg-card border hover:border-primary/20 transition-all lux-noise overflow-hidden"
              data-testid={service.dataId}
            >
              <div className="w-16 h-16 mb-6 rounded-2xl bg-primary/5 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors duration-500">
                <img src={service.image} alt={service.title} className="w-10 h-10 object-contain group-hover:invert transition-all" />
              </div>
              <h3 className="text-xl font-medium mb-3">{service.title}</h3>
              <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
                {service.description}
              </p>
              <a href="#" className="text-xs hairline font-semibold flex items-center gap-2 text-primary group-hover:gap-3 transition-all">
                Saber mais <ArrowRight className="w-3 h-3" />
              </a>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contato" className="py-24 bg-foreground text-background overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 -skew-x-12 translate-x-1/2" />
        
        <div className="container relative z-10 grid md:grid-cols-2 gap-16">
          <div>
            <h2 className="text-display text-4xl md:text-5xl mb-8 leading-tight">
              Agende sua <br /> <span className="text-primary italic">Transformação</span>
            </h2>
            <p className="text-muted-foreground mb-12 max-w-md">
              Entre em contato conosco para uma avaliação personalizada. Estamos prontos para cuidar de você.
            </p>

            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-medium mb-1">Endereço</h4>
                  <p className="text-sm text-muted-foreground opacity-80">
                    Alameda Sarutaiá, 208<br />
                    Jardim Paulista, São Paulo - SP
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-medium mb-1">Telefone</h4>
                  <p className="text-sm text-muted-foreground opacity-80">(11) 91628-0110</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-medium mb-1">E-mail</h4>
                  <p className="text-sm text-muted-foreground opacity-80">contato@marcelapuglisi.com.br</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lux-card bg-white/5 border-white/10 p-8 md:p-12">
            <form className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-wider opacity-60">Nome</label>
                  <input className="w-full bg-white/5 border-b border-white/20 py-2 focus:border-primary outline-none transition-colors" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-wider opacity-60">WhatsApp</label>
                  <input className="w-full bg-white/5 border-b border-white/20 py-2 focus:border-primary outline-none transition-colors" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-wider opacity-60">Assunto</label>
                <input className="w-full bg-white/5 border-b border-white/20 py-2 focus:border-primary outline-none transition-colors" />
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-wider opacity-60">Mensagem</label>
                <textarea rows={4} className="w-full bg-white/5 border-b border-white/20 py-2 focus:border-primary outline-none transition-colors resize-none" />
              </div>
              <Button size="lg" className="w-full rounded-full" data-testid="button-contact-submit">
                Enviar Mensagem
              </Button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t">
        <div className="container flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <span className="text-display text-xl font-semibold">MP</span>
            <span className="text-xs hairline opacity-60 border-l pl-3 ml-1">Marcela Puglisi</span>
          </div>
          
          <div className="flex gap-6 text-sm opacity-60">
            <a href="#" className="hover:text-primary transition-colors">Políticas</a>
            <a href="#" className="hover:text-primary transition-colors">Termos</a>
            <a href="#" className="hover:text-primary transition-colors">Sitemap</a>
          </div>

          <div className="flex gap-4">
            <Button variant="ghost" size="icon" className="rounded-full">
              <Instagram className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="icon" className="rounded-full">
              <MessageCircle className="w-5 h-5" />
            </Button>
          </div>
        </div>
        <div className="container mt-12 text-center text-[10px] hairline opacity-30">
          © 2026 Dra. Marcela Puglisi. Todos os direitos reservados.
        </div>
      </footer>
    </div>
  );
};

export default Home;
