import { describe, expect, it } from 'vitest';
import { PROJECTS } from '../data/portfolioData';
import { filterProjects, validateContactForm } from './portfolioUtils';

describe('portfolioUtils', () => {
  it('filters projects by category and search term', () => {
    const reactOnly = filterProjects(PROJECTS, 'React', '');
    expect(reactOnly.length).toBeGreaterThan(0);
    expect(reactOnly.every((p) => p.category === 'React')).toBe(true);

    const bySearch = filterProjects(PROJECTS, 'Todos', 'IBGE');
    expect(bySearch.map((p) => p.id)).toContain('react-ibge-explorer');

    const empty = filterProjects(PROJECTS, 'Angular', 'termo-inexistente');
    expect(empty).toHaveLength(0);
  });

  it('validates contact form fields and returns specific pt-BR errors', () => {
    const invalid = validateContactForm({
      name: 'A',
      email: 'invalido',
      subject: 'Oi',
      message: 'Curta',
    });
    expect(invalid.name).toBeDefined();
    expect(invalid.email).toBeDefined();
    expect(invalid.subject).toBeDefined();
    expect(invalid.message).toBeDefined();

    const valid = validateContactForm({
      name: 'Maria Silva',
      email: 'maria@empresa.com.br',
      subject: 'Vaga Front-end',
      message: 'Olá Gustavo, gostaríamos de conversar sobre uma vaga.',
    });
    expect(Object.keys(valid)).toHaveLength(0);
  });
});
