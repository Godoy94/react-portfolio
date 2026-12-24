import type {
  ContactFormErrors,
  ContactFormValues,
  ProjectCategory,
  ProjectItem,
} from '../types/portfolio';

export function filterProjects(
  projects: ProjectItem[],
  category: ProjectCategory,
  searchTerm: string
): ProjectItem[] {
  const normalizedQuery = searchTerm.trim().toLowerCase();

  return projects.filter((project) => {
    const matchesCategory = category === 'Todos' || project.category === category;
    if (!matchesCategory) return false;

    if (!normalizedQuery) return true;
    const haystack = [
      project.title,
      project.description,
      project.category,
      ...project.tags,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });
}

const EMAIL_PATTERN = /^[^s@]+@[^s@]+.[^s@]{2,}$/;

export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = 'Informe seu nome com pelo menos 2 caracteres.';
  }

  if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Informe um endereço de e-mail válido.';
  }

  if (values.subject.trim().length < 3) {
    errors.subject = 'Informe um assunto com pelo menos 3 caracteres.';
  }

  if (values.message.trim().length < 10) {
    errors.message = 'Escreva uma mensagem com pelo menos 10 caracteres.';
  }

  return errors;
}
