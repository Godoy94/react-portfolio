import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import App from './App';

describe('Portfolio App', () => {
  beforeEach(() => {
    window.localStorage.clear();
    delete document.documentElement.dataset.theme;
  });

  it('renders hero, skills, timeline and projects', () => {
    render(<App />);
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Projetos em destaque/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Habilidades e tecnologias/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Linha do tempo/i })).toBeInTheDocument();
  });

  it('toggles between dark and light themes', async () => {
    const user = userEvent.setup();
    render(<App />);

    const toggle = screen.getByRole('button', { name: /Ativar tema claro/i });
    expect(document.documentElement.dataset.theme).toBe('dark');

    await user.click(toggle);
    expect(document.documentElement.dataset.theme).toBe('light');
    expect(screen.getByRole('button', { name: /Ativar tema escuro/i })).toBeInTheDocument();
  });

  it('filters projects by category and search query', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: 'Angular' }));
    expect(screen.getByText('Órbita News')).toBeInTheDocument();
    expect(screen.queryByText('IBGE Explorer')).not.toBeInTheDocument();

    const search = screen.getByLabelText(/Buscar projetos por nome ou tecnologia/i);
    await user.type(search, 'inexistente-xyz');
    expect(screen.getByText(/Nenhum projeto encontrado/i)).toBeInTheDocument();
  });

  it('validates and submits the contact form', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /Enviar mensagem/i }));
    expect(screen.getAllByRole('alert')).toHaveLength(4);

    await user.type(screen.getByLabelText(/^Nome$/i), 'Ana Costa');
    await user.type(screen.getByLabelText(/E-mail/i), 'ana@tech.com.br');
    await user.type(screen.getByLabelText(/Assunto/i), 'Proposta de entrevista');
    await user.type(
      screen.getByLabelText(/Mensagem/i),
      'Olá Gustavo, gostamos muito do seu portfólio em React e Angular!'
    );
    await user.click(screen.getByRole('button', { name: /Enviar mensagem/i }));

    expect(screen.getByRole('status')).toHaveTextContent(/Mensagem validada e registrada/i);
  });
});
