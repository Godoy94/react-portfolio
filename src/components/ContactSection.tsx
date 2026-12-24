import { useState, type FormEvent } from 'react';
import { CheckCircle2, Mail, Send } from 'lucide-react';
import type { ContactFormErrors, ContactFormValues } from '../types/portfolio';
import { validateContactForm } from '../utils/portfolioUtils';

const INITIAL_VALUES: ContactFormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function ContactSection() {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const validation = validateContactForm(values);
    setErrors(validation);

    if (Object.keys(validation).length > 0) {
      setSubmitted(false);
      return;
    }

    setSubmitted(true);
    setValues(INITIAL_VALUES);
  };

  return (
    <section id="contato" className="section" aria-labelledby="contato-heading">
      <div className="contact-layout">
        <div className="contact-info">
          <p className="kicker">Vamos conversar</p>
          <h2 id="contato-heading">Entre em contato</h2>
          <p className="section-lead">
            Aberto a conexões técnicas, projetos front-end, arquitetura web e troca de experiências
            sobre React, Angular e TypeScript.
          </p>
          <div className="contact-cards">
            <a href="https://github.com/Godoy94" target="_blank" rel="noopener noreferrer" className="info-card">
              <Mail size={18} />
              <div>
                <strong>GitHub</strong>
                <span>github.com/Godoy94</span>
              </div>
            </a>
            <a
              href="https://www.linkedin.com/in/gustavogodoy1994/"
              target="_blank"
              rel="noopener noreferrer"
              className="info-card"
            >
              <Mail size={18} />
              <div>
                <strong>LinkedIn</strong>
                <span>linkedin.com/in/gustavogodoy1994</span>
              </div>
            </a>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit} noValidate>
          <div className="form-row">
            <div className="form-field">
              <label htmlFor="contact-name">Nome</label>
              <input
                id="contact-name"
                type="text"
                value={values.name}
                onChange={(e) => setValues({ ...values, name: e.target.value })}
                aria-invalid={Boolean(errors.name)}
                placeholder="Seu nome completo"
              />
              {errors.name && <span className="field-error" role="alert">{errors.name}</span>}
            </div>

            <div className="form-field">
              <label htmlFor="contact-email">E-mail</label>
              <input
                id="contact-email"
                type="email"
                value={values.email}
                onChange={(e) => setValues({ ...values, email: e.target.value })}
                aria-invalid={Boolean(errors.email)}
                placeholder="voce@exemplo.com"
              />
              {errors.email && <span className="field-error" role="alert">{errors.email}</span>}
            </div>
          </div>

          <div className="form-field">
            <label htmlFor="contact-subject">Assunto</label>
            <input
              id="contact-subject"
              type="text"
              value={values.subject}
              onChange={(e) => setValues({ ...values, subject: e.target.value })}
              aria-invalid={Boolean(errors.subject)}
              placeholder="Ex.: Oportunidade ou projeto front-end"
            />
            {errors.subject && <span className="field-error" role="alert">{errors.subject}</span>}
          </div>

          <div className="form-field">
            <label htmlFor="contact-message">Mensagem</label>
            <textarea
              id="contact-message"
              rows={4}
              value={values.message}
              onChange={(e) => setValues({ ...values, message: e.target.value })}
              aria-invalid={Boolean(errors.message)}
              placeholder="Conte um pouco sobre o projeto ou oportunidade..."
            />
            {errors.message && <span className="field-error" role="alert">{errors.message}</span>}
          </div>

          {submitted && (
            <div className="form-success" role="status">
              <CheckCircle2 size={18} />
              <span>Mensagem validada e registrada com sucesso! Obrigado pelo contato.</span>
            </div>
          )}

          <button type="submit" className="btn btn-primary">
            <Send size={16} />
            <span>Enviar mensagem</span>
          </button>
        </form>
      </div>
    </section>
  );
}
