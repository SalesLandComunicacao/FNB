import { motion } from "framer-motion";
import { SiN8N, SiSupabase, SiGooglegemini, SiClaudecode } from "react-icons/si";
import type { IconType } from "react-icons";
import antigravityLogo from "@/assets/logos/antigravity.png";
import goHighLevelLogo from "@/assets/logos/gohighlevel.png";

// Sem logo pública oficial disponível — glifo próprio até substituírem pelo asset da marca.
const HermesIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
    <path
      d="M12 2 4 6v6c0 5 3.5 8.5 8 10 4.5-1.5 8-5 8-10V6l-8-4Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    <path d="M8 11.5 11 14.5 16 8.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

type ToolLogo =
  | { kind: "icon"; icon: IconType }
  | { kind: "image"; src: string; alt: string };

const tools: { logo: ToolLogo; title: string; description: string }[] = [
  {
    logo: { kind: "icon", icon: SiN8N },
    title: "Automação de Elite (N8N)",
    description: "Vá muito além do básico. Aprenda a evitar bloqueios em disparos, criar fluxos complexos e integrar APIs como um sênior.",
  },
  {
    logo: { kind: "icon", icon: SiSupabase },
    title: "Inteligência de Dados",
    description: "Implementação real de RAG (Retrieval-Augmented Generation) e uso de Supabase como banco de dados para aplicações que param em pé.",
  },
  {
    logo: { kind: "icon", icon: SiGooglegemini },
    title: "Desenvolvimento Acelerado por I.A.",
    description: "Use o Gemini como seu programador pessoal e domine o VS Code e Python sem precisar de 4 anos de faculdade.",
  },
  {
    logo: { kind: "image", src: antigravityLogo, alt: "Antigravity" },
    title: "Trilha No-Code Avançada",
    description: "Do zero ao avançado usando Antigravity e as melhores ferramentas do mercado.",
  },
  {
    logo: { kind: "icon", icon: SiClaudecode },
    title: "Claude Code",
    description: "Aprenda a construir sites, apps e sistemas completos usando o Claude e se torne um especialista de verdade na ferramenta de I.A. mais poderosa do mercado.",
  },
  {
    logo: { kind: "icon", icon: HermesIcon },
    title: "Hermes Agent",
    description: "Crie agentes de I.A. personalizados sem depender do N8N — automações inteligentes construídas do seu jeito, com mais controle e menos complexidade.",
  },
  {
    logo: { kind: "image", src: goHighLevelLogo, alt: "Go High Level" },
    title: "CRM (Go High Level)",
    description: "Domine o serviço e o produto de maior demanda do mercado. Aprenda a implementar e vender CRM através do Go High Level, a plataforma que move a Nova Economia.",
  },
];

const TechnicalArsenal = () => {
  return (
    <section className="relative py-16 md:py-20 overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-20" />

      <div className="container px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          className="text-center mb-12"
        >
          <span className="inline-block text-xs uppercase tracking-[0.3em] text-muted-foreground mb-4">
            Conhecimento Técnico
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
            O Arsenal Técnico que
            <br />
            <span className="text-gradient">Você Vai Garantir</span>
          </h2>
          <p className="max-w-2xl mx-auto text-foreground/60">
            Domine a BASE de ferramentas da Nova Economia.
            Não ensinamos ferramentas soltas. Ensinamos a arquitetura de soluções robustas.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {tools.map((tool, index) => (
            <motion.div
              key={tool.title}
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: [0.25, 0.1, 0.25, 1] }}
              className="group relative p-8 border border-border rounded-xl bg-card/30 hover:bg-card/60 hover:border-foreground/20 transition-all duration-500"
            >
              {/* Icon / Logo */}
              <div className="w-12 h-12 rounded-lg bg-foreground/5 border border-border flex items-center justify-center mb-6 group-hover:bg-foreground/10 group-hover:border-foreground/30 transition-all duration-300 overflow-hidden">
                {tool.logo.kind === "icon" ? (
                  <tool.logo.icon className="w-6 h-6 text-foreground/80" />
                ) : (
                  <img src={tool.logo.src} alt={tool.logo.alt} className="w-7 h-7 object-contain" />
                )}
              </div>

              <h3 className="font-display text-xl font-semibold mb-3 group-hover:text-gradient transition-all duration-300">
                {tool.title}
              </h3>

              <p className="text-foreground/60 leading-relaxed">
                {tool.description}
              </p>

              {/* Hover glow effect */}
              <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-foreground/5 to-transparent" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechnicalArsenal;
