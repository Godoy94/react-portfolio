import { Briefcase, Code2, GraduationCap, MapPin, Moon, Sun } from 'lucide-react';
import { ContactSection } from './components/ContactSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SKILL_GROUPS, TIMELINE } from './data/portfolioData';
import { useTheme } from './hooks/useTheme';

export function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="page">
      <a href="#conteudo" className="skip-link">
        Pular para o conteúdo
      </a>

      <header className="site-header">
        <div className="container header-inner">
          <a href="#topo" className="brand">
            <Code2 size={20} />
            <span>Gustavo Godoy</span>
          </a>

          <nav className="nav" aria-label="Navegação principal">
            <a href="#projetos">Projetos</a>
            <a href="#habilidades">Habilidades</a>
            <a href="#trajetoria">Trajetória</a>
            <a href="#contato">Contato</a>
          </nav>

          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-pressed={theme === 'light'}
            aria-label={theme === 'dark' ? 'Ativar tema claro' : 'Ativar tema escuro'}
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            <span>{theme === 'dark' ? 'Claro' : 'Escuro'}</span>
          </button>
        </div>
      </header>

      <main id="conteudo" className="container">
        <section id="topo" className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="location-pill">
              <MapPin size={14} />
              <span>São Paulo, SP · Front-end &amp; Engenharia de Software</span>
            </p>
            <h1 id="hero-title">
              Interfaces modernas em <span>React</span>, <span>Angular</span> e{' '}
              <span>TypeScript</span>.
            </h1>
            <p className="hero-lead">
              Desenvolvedor front-end com experiência em produtos web e mobile para varejo e
              fintech, micro frontends, design systems, testes automatizados e acessibilidade.
            </p>
            <div className="hero-actions">
              <a href="#projetos" className="btn btn-primary">
                Explorar projetos
              </a>
              <a
                href="https://github.com/Godoy94"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost"
              >
                Ver GitHub
              </a>
            </div>
            <dl className="metrics">
              <div>
                <dt>Foco principal</dt>
                <dd>React 19 · Angular 22</dd>
              </div>
              <div>
                <dt>Mobile</dt>
                <dd>React Native</dd>
              </div>
              <div>
                <dt>Qualidade</dt>
                <dd>Testes &amp; CI/CD</dd>
              </div>
            </dl>
          </div>

          <div className="hero-visual">
            <img
              src="/me-img.png"
              alt="Retrato de Gustavo Godoy"
              className="portrait"
              width={320}
              height={320}
            />
          </div>
        </section>

        <ProjectsSection />

        <section id="habilidades" className="section" aria-labelledby="habilidades-heading">
          <div className="section-header">
            <div>
              <p className="kicker">Stack técnica</p>
              <h2 id="habilidades-heading">Habilidades e tecnologias</h2>
            </div>
          </div>

          <div className="skills-grid">
            {SKILL_GROUPS.map((group) => (
              <article key={group.title} className="skill-card">
                <h3>{group.title}</h3>
                <p className="muted">{group.subtitle}</p>
                <ul className="skill-list">
                  {group.skills.map((skill) => (
                    <li key={skill.name}>
                      <span>{skill.name}</span>
                      <span className="level-badge">{skill.level}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="trajetoria" className="section" aria-labelledby="trajetoria-heading">
          <div className="section-header">
            <div>
              <p className="kicker">Experiência &amp; Formação</p>
              <h2 id="trajetoria-heading">Linha do tempo</h2>
            </div>
          </div>

          <ol className="timeline">
            {TIMELINE.map((item) => (
              <li key={item.id} className="timeline-item">
                <div className="timeline-icon" aria-hidden="true">
                  {item.type === 'experience' ? <Briefcase size={16} /> : <GraduationCap size={16} />}
                </div>
                <div className="timeline-content">
                  <span className="timeline-period">{item.period}</span>
                  <h3>{item.role}</h3>
                  <p className="timeline-org">{item.organization}</p>
                  <p className="timeline-summary">{item.summary}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <ContactSection />
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <p>© {new Date().getFullYear()} Gustavo Godoy Domingues · Portfólio em React 19 &amp; TypeScript</p>
          <a href="#topo">Voltar ao topo</a>
        </div>
      </footer>
    </div>
  );
}

export default App;
