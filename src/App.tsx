import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, MapPin, Phone, Instagram } from 'lucide-react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';

const PROJECTS = [
  {
    id: 1,
    title: 'Casa Jansad',
    category: 'Residencial',
    badge: 'APROVADO',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200',
  },
  {
    id: 2,
    title: 'Clínica Multiscan',
    category: 'Saúde',
    badge: 'REGULARIZADO',
    image: 'https://images.unsplash.com/photo-1629236714795-09d1e0d63a89?auto=format&fit=crop&q=80&w=1200',
  },
  {
    id: 3,
    title: 'Consultório Odontológico',
    category: 'Comercial',
    badge: null,
    image: 'https://images.unsplash.com/photo-1629236714817-d7f39b86e4d9?auto=format&fit=crop&q=80&w=1200',
  },
  {
    id: 4,
    title: 'Sala de Estar Integrada',
    category: 'Residencial',
    badge: null,
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=1200',
  },
];

const SERVICES = [
  {
    id: '01',
    title: 'Arquitetura & Interiores',
    description: 'Você tem uma ideia de como quer que o seu espaço seja. A gente transforma isso em projeto, em detalhe, em realidade — residencial, comercial ou de saúde.',
    tags: ['Projeto residencial', 'Projeto comercial', 'Design de interiores', 'Reforma em geral'],
  },
  {
    id: '02',
    title: 'Regularização de Imóveis',
    description: 'Imóvel sem habite-se, com obra irregular ou que precisa de aprovação na prefeitura? A ZAHIR conhece cada etapa desse caminho — e cuida de tudo por você.',
    tags: ['Habite-se', 'Usucapião', 'Vigilância sanitária', 'Laudo de acessibilidade', 'Proj. hidrossanitário'],
  },
  {
    id: '03',
    title: 'Projetos de Saúde',
    description: 'Clínicas, consultórios e estabelecimentos de saúde exigem aprovação específica junto à Vigilância Sanitária Estadual e Municipal. A ZAHIR domina esse processo.',
    tags: ['Vigilância sanitária estadual', 'PBA', 'ANVISA', 'Projeto arquitetônico'],
  },
];

const FAQ_ITEMS = [
  {
    q: 'Meu imóvel tem anos sem documentação. Ainda tem solução?',
    a: 'Na maioria dos casos, sim. O primeiro passo é um diagnóstico — a ZAHIR analisa a situação e te diz o que é possível fazer, sem custo inicial.',
  },
  {
    q: 'Quanto tempo leva a regularização?',
    a: 'Depende do tipo de imóvel e do órgão envolvido. Processos simples levam de 60 a 120 dias úteis. O prazo real fica definido já na proposta — sem estimativas vagas.',
  },
  {
    q: 'Posso contratar só o projeto de interiores, sem a obra?',
    a: 'Sim. A ZAHIR entrega o projeto completo para você executar com quem preferir — ou acompanha a execução se você quiser. Você escolhe o nível de envolvimento.',
  },
  {
    q: 'Vocês atendem fora de Serra?',
    a: 'Sim. Atendemos toda a Grande Vitória — Vitória, Vila Velha, Cariacica, Guarapari e região.',
  },
  {
    q: 'Vocês fazem projeto e regularização juntos?',
    a: 'Sim, e é um dos nossos diferenciais. Você não precisa de escritórios diferentes para cada coisa — a ZAHIR cuida das duas pontas.',
  },
];

function FAQAccordion() {
  const [open, setOpen] = useState<number | null>(2);
  return (
    <div>
      {FAQ_ITEMS.map((item, i) => (
        <div key={i} className="border-b border-white/10">
          <button
            onClick={() => setOpen(open === i ? null : i)}
            className="w-full flex justify-between items-center py-6 text-left group"
          >
            <span className="text-sm font-light text-white group-hover:text-gray-300 transition-colors pr-8">
              {item.q}
            </span>
            <span className="text-[#25D366] text-xl shrink-0 transition-transform duration-300" style={{ transform: open === i ? 'rotate(45deg)' : 'rotate(0deg)' }}>
              +
            </span>
          </button>
          <AnimatePresence>
            {open === i && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <p className="text-sm text-gray-400 font-light leading-relaxed pb-6 pr-8">
                  {item.a}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState('Todos');
  
  const filters = ['Todos', 'Residencial', 'Comercial', 'Saúde', 'Regularização'];
  const filteredProjects = activeFilter === 'Todos'
    ? PROJECTS
    : PROJECTS.filter(p => p.category === activeFilter);

  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const smoothScroll = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>, targetId: string) => {
    e.preventDefault();
    const target = document.getElementById(targetId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#0d0d0d] text-white font-sans selection:bg-white selection:text-black relative overflow-hidden">
      {/* Decorative Architecture Lines */}
      <div className="absolute inset-0 opacity-10 pointer-events-none z-0">
        <div className="absolute top-0 left-[8vw] w-[1px] h-full bg-white hidden md:block"></div>
      </div>
      
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-500 border-b border-white/10 ${isScrolled ? 'bg-[#0d0d0d]/90 backdrop-blur-md h-[80px]' : 'bg-transparent h-[120px]'} px-6 md:px-[8vw] flex items-center justify-between`}>
        <div className="flex flex-col relative z-50 cursor-pointer" onClick={(e) => smoothScroll(e, 'home')}>
          <a href="#" className="text-xl font-medium tracking-[0.3em] uppercase hover:text-gray-300 transition-colors">
            ZAHIR
          </a>
          <span className="text-[10px] text-gray-500 uppercase tracking-widest hidden md:block mt-1">Arquitetura & Regularização</span>
        </div>
        
        <div className="hidden md:flex gap-10 text-[13px] uppercase tracking-widest text-gray-400 relative z-50">
          {[
            { id: 'work', label: 'Portfólio' },
            { id: 'studio', label: 'Estúdio' },
            { id: 'processo', label: 'Processo' },
            { id: 'services', label: 'Serviços' },
            { id: 'contact', label: 'Contato' }
          ].map((item) => (
            <a 
              key={item.id} 
              href={`#${item.id}`} 
              onClick={(e) => smoothScroll(e, item.id)}
              className="hover:text-white transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-6 relative z-50">
          <button 
            onClick={(e) => smoothScroll(e, 'contact')}
            className="border border-white/30 px-6 py-3 text-[11px] uppercase tracking-widest hover:bg-white hover:text-black transition-colors"
          >
            Agendar Conversa
          </button>
          <a href="https://wa.me/5527992738797?text=Olá! Vim pelo site e gostaria de conversar." target="_blank" rel="noopener noreferrer" className="bg-[#25D366] text-black px-5 py-3 rounded-sm flex items-center gap-2 cursor-pointer hover:bg-[#20b858] transition-colors">
            <span className="font-bold text-[13px]">(27) 99273-8797</span>
          </a>
        </div>

        <button 
          className="md:hidden z-50 relative p-2 -mr-2 text-white"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 bg-[#0d0d0d] z-40 flex flex-col justify-center px-6 md:hidden pt-20"
          >
            <div className="flex flex-col space-y-6 text-4xl font-serif font-light">
              {[
                { id: 'work', label: 'Portfólio' },
                { id: 'studio', label: 'Estúdio' },
                { id: 'processo', label: 'Processo' },
                { id: 'services', label: 'Serviços' },
                { id: 'contact', label: 'Contato' }
              ].map((item, i) => (
                <motion.a 
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * i, duration: 0.5 }}
                  href={`#${item.id}`}
                  onClick={(e) => smoothScroll(e, item.id)}
                  className="hover:text-gray-400 transition-colors uppercase tracking-widest text-2xl"
                >
                  {item.label}
                </motion.a>
              ))}
            </div>
            <div className="mt-16 flex space-x-6 text-gray-500">
              <a
                href="https://www.instagram.com/zahirarquiteturaeregularizacao"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Instagram className="w-5 h-5 hover:text-white transition-colors cursor-pointer" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section id="home" className="relative h-screen w-full overflow-hidden flex items-center border-b border-white/10 px-6 md:px-[8vw]">
        {/* Background Image adapted to the layout pattern */}
        <motion.div style={{ y: heroY }} className="absolute inset-0 w-full h-[120%] -top-[10%] opacity-20 pointer-events-none z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-[#0d0d0d] via-[#0d0d0d]/80 to-transparent z-10 hidden md:block" />
          <div className="absolute inset-0 bg-[#0d0d0d]/50 z-10 md:hidden" />
          <img 
            src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=2000" 
            alt="Modern architectural structure" 
            className="w-full h-full object-cover grayscale"
          />
        </motion.div>

        {/* Watermark 'A' */}
        <div className="absolute bottom-[-100px] right-[-50px] opacity-[0.04] text-[40vw] font-serif pointer-events-none leading-none z-0 hidden md:block">
          Z
        </div>
        
        <div className="w-full md:w-3/5 flex flex-col justify-center relative z-20 mt-20">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="w-12 h-[1px] bg-white/30 mb-6 hidden md:block"></div>
            <span className="text-gray-500 text-xs uppercase tracking-[0.2em] mb-4 block">Serra · Espírito Santo · desde 2019</span>
            <h1 className="text-[50px] md:text-[72px] leading-[1.05] font-light font-serif mb-8">
              Seu espaço do jeito<br/>que você imaginou.
              <span className="block text-gray-400 mt-2">Com toda a documentação em ordem.</span>
            </h1>
            <p className="text-gray-400 text-lg max-w-lg font-light leading-relaxed mb-10">
              Arquitetura, interiores e regularização de imóveis na Grande Vitória — do início ao fim, com a ZAHIR.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <button 
              onClick={(e) => smoothScroll(e, 'contact')}
              className="bg-white text-black px-10 py-4 text-[12px] uppercase tracking-[0.15em] font-bold hover:bg-gray-200 transition-colors"
            >
              Falar com a equipe
            </button>
            <button 
              onClick={(e) => smoothScroll(e, 'work')}
              className="border border-white/20 px-10 py-4 text-[12px] uppercase tracking-[0.15em] hover:bg-white hover:text-black transition-colors"
            >
              Ver Projetos
            </button>
          </motion.div>
        </div>
      </section>

      {/* Studio / About Section */}
      <section id="studio" className="py-24 md:py-40 px-6 md:px-[8vw] border-b border-white/10 relative z-10 bg-[#0d0d0d]">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
          <div className="md:col-span-4">
            <h2 className="text-white/40 text-xs font-medium uppercase tracking-widest mb-3">01 / O Estúdio</h2>
          </div>
          <div className="md:col-span-8 md:pl-12 lg:pl-0">
            <motion.h3 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="text-3xl md:text-5xl font-serif font-light leading-tight text-white mb-8"
            >
              Um escritório que trata o seu projeto como se fosse o nosso.
            </motion.h3>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-sm text-gray-400 font-light leading-relaxed max-w-2xl"
            >
              Nascemos em Serra em 2019 com uma proposta simples: fazer arquitetura
              e regularização com atenção de verdade. Aqui você fala com quem faz —
              não com atendente, não com intermediário. Da primeira conversa à entrega,
              a equipe da ZAHIR está com você.
            </motion.p>

            <div className="flex gap-8 mt-8 mb-12 border-t border-white/10 pt-8">
              {[
                { num: '2019', label: 'Fundação' },
                { num: 'CAU/ES', label: 'Registro' },
                { num: 'Serra–ES', label: 'e Grande Vitória' },
              ].map((m) => (
                <div key={m.num}>
                  <div className="text-2xl font-serif font-light text-white">{m.num}</div>
                  <div className="text-[10px] text-gray-500 uppercase tracking-widest mt-1">{m.label}</div>
                </div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.4 }}
              className="mt-12"
            >
              <img 
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200" 
                alt="Studio interior" 
                loading="lazy"
                className="w-full aspect-[16/9] object-cover grayscale opacity-60 hover:opacity-100 transition-opacity duration-700 rounded-sm"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Selected Works */}
      <section id="work" className="py-24 md:py-40 border-b border-white/10 relative z-10 bg-[#0d0d0d]">
        <div className="px-6 md:px-[8vw]">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 md:mb-24">
            <div>
              <h2 className="text-white/40 text-xs font-medium uppercase tracking-widest mb-4">02 / Portfólio</h2>
              <h3 className="text-4xl md:text-6xl font-serif font-light tracking-tight">Obras Selecionadas</h3>
            </div>
            <a href="#" className="hidden md:block border border-white/20 px-8 py-4 text-[11px] uppercase tracking-[0.15em] hover:bg-white hover:text-black transition-colors mt-8 md:mt-0">
              Ver Arquivo
            </a>
          </div>

          <div className="flex flex-wrap gap-3 mb-16">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`px-5 py-2 text-[10px] uppercase tracking-widest border transition-colors rounded-full
                  ${activeFilter === f
                    ? 'bg-white text-black border-white'
                    : 'border-white/20 text-gray-400 hover:border-white/50 hover:text-white'
                  }`}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16 md:gap-y-24">
            {filteredProjects.map((project, index) => (
              <motion.div 
                key={project.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.8, delay: (index % 2) * 0.2 }}
                className={`group cursor-pointer ${index % 2 !== 0 ? 'md:mt-32' : ''}`}
              >
                <div className="overflow-hidden mb-6 aspect-[4/5] relative border border-white/10 bg-white/5 p-4 rounded-sm backdrop-blur-sm">
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />
                  {project.badge && (
                    <div className="absolute top-3 right-3 z-20 bg-black/80 backdrop-blur-sm px-3 py-1 rounded-sm">
                      <span className="text-[9px] uppercase tracking-widest text-white font-bold">
                        {project.badge}
                      </span>
                    </div>
                  )}
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    loading="lazy"
                    className="w-full h-full object-cover transform scale-100 group-hover:scale-105 transition-transform duration-1000 ease-[0.22,1,0.36,1] grayscale hover:grayscale-0"
                  />
                </div>
                <div className="flex justify-between items-start px-2">
                  <div>
                    <h3 className="text-2xl font-serif font-light mb-2">{project.title}</h3>
                    <p className="text-[10px] uppercase tracking-widest text-gray-500">{project.category}</p>
                  </div>
                  <span className="text-gray-500 group-hover:text-white transition-colors duration-300">
                    <ArrowRight className="w-5 h-5 -rotate-45" />
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-16 text-center md:hidden">
            <a href="#" className="border border-white/20 px-8 py-4 text-[11px] uppercase tracking-[0.15em] hover:bg-white hover:text-black transition-colors inline-block">
              Ver Todos os Projetos
            </a>
          </div>
        </div>
      </section>

      {/* Como Funciona */}
      <section id="processo" className="py-24 md:py-40 px-6 md:px-[8vw] border-b border-white/10 relative z-10 bg-[#111]">
        <div className="mb-16">
          <h2 className="text-white/40 text-xs font-medium uppercase tracking-widest mb-4">03 / Processo</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">
            <h3 className="text-4xl md:text-5xl font-serif font-light leading-tight">
              É mais simples do que parece.
            </h3>
            <p className="text-gray-400 font-light leading-relaxed self-end">
              A gente assume toda a parte difícil. Você acompanha sem precisar entender cada detalhe burocrático.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-0 border border-white/10 rounded-sm overflow-hidden">
          {[
            { num: '01', title: 'Conversa', desc: 'Você nos conta o que precisa — ou o que está imaginando. Sem formulário, sem burocracia: só uma conversa.' },
            { num: '02', title: 'Proposta clara', desc: 'Você recebe uma proposta com tudo definido: escopo, prazo e valor. Nada vago, nada que muda no meio.' },
            { num: '03', title: 'A ZAHIR cuida', desc: 'Projeto, visitas, documentação, protocolos. A gente conduz tudo e te mantém informado em cada etapa.' },
            { num: '04', title: 'Entrega', desc: 'O espaço que você imaginou — ou o documento que você precisava. Entregue do jeito combinado.' },
          ].map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="p-8 md:p-10 border-b md:border-b-0 md:border-r border-white/10 last:border-0 group hover:bg-white/5 transition-colors"
            >
              <div className="text-white/40 text-xs font-medium uppercase tracking-widest mb-6">{step.num}</div>
              <h4 className="text-xl font-serif font-light mb-4">{step.title}</h4>
              <div className="w-8 h-[1px] bg-white/20 mb-4 group-hover:w-16 transition-all duration-500"></div>
              <p className="text-sm text-gray-400 font-light leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-24 md:py-40 px-6 md:px-[8vw] border-b border-white/10 relative z-10 bg-[#0d0d0d]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-12 mb-8">
            <h2 className="text-white/40 text-xs font-medium uppercase tracking-widest mb-4">04 / Serviços</h2>
            <h3 className="text-4xl md:text-5xl font-serif font-light leading-tight">
              Seja para criar algo novo<br/>ou regularizar o que já existe.
            </h3>
          </div>
          
          <div className="lg:col-span-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            {SERVICES.map((service, index) => (
              <motion.div 
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white/5 border border-white/10 p-10 rounded-sm backdrop-blur-sm group hover:border-white/30 transition-colors"
              >
                <div className="text-white/40 text-xs font-medium uppercase tracking-widest mb-6">
                  {service.id} / SERVIÇO
                </div>
                <h4 className="text-2xl font-serif font-light mb-4">{service.title}</h4>
                <div className="w-full h-[1px] bg-white/10 mb-6 group-hover:w-1/2 transition-all duration-500"></div>
                <p className="text-sm text-gray-400 font-light leading-relaxed mb-6">
                  {service.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {service.tags.map((tag, i) => (
                    <span key={i} className="border border-white/20 rounded-full px-3 py-1 text-[10px] uppercase tracking-widest text-gray-400">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24 md:py-40 px-6 md:px-[8vw] border-b border-white/10 relative z-10 bg-[#0d0d0d]">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16">
          <div className="md:col-span-4">
            <h2 className="text-white/40 text-xs font-medium uppercase tracking-widest mb-4">05 / FAQ</h2>
            <h3 className="text-3xl md:text-4xl font-serif font-light leading-tight mb-6">
              Dúvidas que a gente responde todo dia.
            </h3>
            <p className="text-gray-400 font-light text-sm leading-relaxed mb-8">
              Prefere falar direto com a gente? Respondemos em minutos.
            </p>
            <a
              href="https://wa.me/5527992738797?text=Olá! Vim pelo site e tenho uma dúvida."
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#25D366] text-black px-6 py-3 text-[11px] uppercase tracking-widest font-bold hover:bg-[#20b858] transition-colors inline-block"
            >
              Chamar no WhatsApp
            </a>
          </div>

          <div className="md:col-span-8">
            <FAQAccordion />
          </div>
        </div>
      </section>

      {/* Contact / Footer */}
      <footer id="contact" className="bg-[#0d0d0d] pt-24 border-t border-white/10 relative z-10 overflow-hidden">
        <div className="px-6 md:px-[8vw]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-24">
            <div className="lg:col-span-4">
              <h2 className="text-white/40 text-xs font-medium uppercase tracking-widest mb-4">06 / Contato</h2>
              <h3 className="text-4xl md:text-5xl font-serif font-light mb-4 text-white">Conta pra gente o que você está pensando.</h3>
              <p className="text-gray-400 font-light max-w-md mb-8">
                Seja um projeto novo ou uma situação para resolver — a gente ouve e te responde em até 1 hora.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="https://wa.me/5527992738797?text=Olá! Vim pelo site e gostaria de agendar uma conversa."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-white/30 text-white px-8 py-4 text-[11px] uppercase tracking-[0.15em] font-medium hover:bg-white hover:text-black transition-colors text-center w-fit"
                >
                  Agendar conversa
                </a>
                <a href="https://wa.me/5527992738797?text=Olá! Vim pelo site e gostaria de conversar." target="_blank" rel="noopener noreferrer" className="bg-[#25D366] text-black px-8 py-4 rounded-sm flex items-center justify-center gap-2 cursor-pointer hover:bg-[#20b858] transition-colors w-fit">
                  <span className="font-bold text-[13px]">(27) 99273-8797</span>
                </a>
              </div>
            </div>
            
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-12 text-sm pt-4">
              <div>
                <h4 className="text-[10px] text-gray-500 uppercase tracking-widest mb-6">Localização do Estúdio</h4>
                <address className="not-italic text-gray-400 font-light leading-relaxed space-y-4">
                  <div className="flex items-start space-x-3">
                    <MapPin className="w-4 h-4 mt-1 text-gray-500 shrink-0" />
                    <span>R. Abdo Saad, 577<br/>Serra, ES<br/>Brasil</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Phone className="w-4 h-4 text-gray-500 shrink-0" />
                    <span>(27) 99273-8797</span>
                  </div>
                </address>
              </div>

              {/* Formulário */}
              <div>
                <h4 className="text-[10px] text-gray-500 uppercase tracking-widest mb-6">Ou manda uma mensagem</h4>
                <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                  <input
                    type="text"
                    placeholder="Seu nome"
                    className="w-full bg-white/5 border border-white/10 px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-white/40 transition-colors rounded-sm"
                  />
                  <input
                    type="text"
                    placeholder="Seu WhatsApp"
                    className="w-full bg-white/5 border border-white/10 px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-white/40 transition-colors rounded-sm"
                  />
                  <select className="w-full bg-white/5 border border-white/10 px-4 py-3 text-sm text-gray-400 focus:outline-none focus:border-white/40 transition-colors rounded-sm appearance-none">
                    <option value="">O que você precisa?</option>
                    <option value="projeto">Projeto novo</option>
                    <option value="regularizacao">Regularização</option>
                    <option value="ambos">Os dois</option>
                  </select>
                  <textarea
                    rows={3}
                    placeholder="Conta um pouco mais..."
                    className="w-full bg-white/5 border border-white/10 px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-white/40 transition-colors rounded-sm resize-none"
                  />
                  <button
                    type="submit"
                    className="w-full border border-white/30 px-6 py-3 text-[11px] uppercase tracking-widest hover:bg-white hover:text-black transition-colors"
                  >
                    Enviar
                  </button>
                </form>
              </div>
              
              <div>
                <h4 className="text-[10px] text-gray-500 uppercase tracking-widest mb-6">Redes Sociais</h4>
                <ul className="space-y-4 text-gray-400 font-light">
                  <li>
                    <a
                      href="https://www.instagram.com/zahirarquiteturaeregularizacao"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-white transition-colors flex items-center space-x-3"
                    >
                      <Instagram className="w-4 h-4" />
                      <span>@zahirarquiteturaeregularizacao</span>
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          
          <div className="h-auto md:h-[140px] border-t border-white/10 -mx-6 md:-mx-[8vw] px-6 md:px-[8vw] flex items-center bg-[#0d0d0d] z-50">
            <div className="grid grid-cols-2 md:grid-cols-4 w-full divide-y md:divide-y-0 md:divide-x divide-white/5 border-x border-white/5">
              <div className="flex flex-col items-center justify-center py-8 md:py-6">
                <span className="text-3xl font-serif font-light">+5 anos</span>
                <span className="text-[10px] text-gray-500 uppercase tracking-widest mt-1 text-center">Atendendo a Grande Vitória</span>
              </div>
              <div className="flex flex-col items-center justify-center py-8 md:py-6 md:border-l border-white/5">
                <span className="text-3xl font-serif font-light">2 em 1</span>
                <span className="text-[10px] text-gray-500 uppercase tracking-widest mt-1 text-center">Projetos e Aprovações</span>
              </div>
              <div className="flex flex-col items-center justify-center py-8 md:py-6 border-t md:border-t-0 md:border-l border-white/5">
                <span className="text-3xl font-serif font-light text-white">100%</span>
                <span className="text-[10px] text-gray-500 uppercase tracking-widest mt-1 text-center">Projetos Aprovados</span>
              </div>
              <div className="flex flex-col items-center justify-center py-8 md:py-6 md:border-l border-white/5">
                <span className="text-3xl font-serif font-light">CAU/ES</span>
                <span className="text-[10px] text-gray-500 uppercase tracking-widest mt-1 text-center">Registro Profissional</span>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Decorative Vertical Location (From Design HTML) */}
      <div className="hidden xl:flex absolute right-8 top-[50%] -translate-y-1/2 flex-col items-center gap-4 z-0 pointer-events-none">
        <div className="w-[1px] h-32 bg-white/10"></div>
        <div className="rotate-90 text-[10px] text-gray-600 uppercase tracking-[0.5em] whitespace-nowrap my-32">R. Abdo Saad, 577 · Serra, ES</div>
        <div className="w-[1px] h-32 bg-white/10"></div>
      </div>
      {/* WhatsApp Flutuante — mobile only */}
      <a
        href="https://wa.me/5527992738797?text=Olá! Vim pelo site e gostaria de conversar."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-[999] md:hidden bg-[#25D366] text-black w-14 h-14 rounded-full flex items-center justify-center shadow-lg hover:bg-[#20b858] transition-colors"
        aria-label="Chamar no WhatsApp"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      </a>
    </div>
  );
}
