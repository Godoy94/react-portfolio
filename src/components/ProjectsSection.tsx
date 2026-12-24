import { useState } from 'react';
import { ExternalLink, FolderGit2, Search } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import type { ProjectCategory } from '../types/portfolio';
import { filterProjects } from '../utils/portfolioUtils';

const CATEGORIES: ProjectCategory[] = ['Todos', 'React', 'Angular', 'TypeScript', 'Mobile'];

export function ProjectsSection() {
  const [category, setCategory] = useState<ProjectCategory>('Todos');
  const [query, setQuery] = useState('');

  const filtered = filterProjects(PROJECTS, category, query);

  return (
    <section id="projetos" className="section" aria-labelledby="projetos-heading">
      <div className="section-header">
        <div>
          <p className="kicker">Portfólio selecionado</p>
          <h2 id="projetos-heading">Projetos em destaque</h2>
        </div>

        <div className="search-box">
          <Search size={16} aria-hidden="true" />
          <label htmlFor="project-search" className="sr-only">
            Buscar projetos por nome ou tecnologia
          </label>
          <input
            id="project-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar por stack ou projeto..."
          />
        </div>
      </div>

      <div className="filter-bar" role="group" aria-label="Filtrar projetos por categoria">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`filter-pill ${category === cat ? 'active' : ''}`}
            aria-pressed={category === cat}
            onClick={() => setCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <p>Nenhum projeto encontrado para os filtros aplicados.</p>
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => {
              setCategory('Todos');
              setQuery('');
            }}
          >
            Limpar filtros
          </button>
        </div>
      ) : (
        <div className="projects-grid">
          {filtered.map((project) => (
            <article key={project.id} className="project-card">
              <div className="project-top">
                <span className="category-badge">{project.category}</span>
                <span className="highlight-text">{project.highlight}</span>
              </div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <ul className="tag-list" aria-label="Tecnologias utilizadas">
                {project.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
              <div className="project-links">
                <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="link-btn">
                  <FolderGit2 size={15} />
                  <span>Código no GitHub</span>
                </a>
                {project.demoUrl && (
                  <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="link-btn accent">
                    <ExternalLink size={15} />
                    <span>Demo online</span>
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
