import ContactActions from "../components/ContactActions";
import Photo from "../components/Photo";
import React from "react";
import { useParams } from "react-router-dom";
import { BLOG_POSTS, blogPath } from "../blog-posts";
import EnhancedSEO from "../components/EnhancedSEO";
import NotFound from "./NotFound";

const formatDate = (iso: string) =>
  new Date(`${iso}T12:00:00-03:00`).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

export default function BlogPost() {
  const { postSlug } = useParams();
  const post = BLOG_POSTS.find((p) => p.slug === postSlug);
  if (!post) return <NotFound />;
  const path = blogPath(post.slug);
  return (
    <>
      <EnhancedSEO
        title={`${post.title} | Alumimec`}
        description={post.description}
        canonical={path}
        ogImage={post.image}
        breadcrumbs={[
          { name: "Início", url: "/" },
          { name: "Blog", url: "/blog" },
          { name: post.title, url: path },
        ]}
        faqItems={post.faqs}
      />
      <nav className="wrap breadcrumb" aria-label="Você está aqui">
        <a href="/">Início</a> / <a href="/blog">Blog</a> / {post.title}
      </nav>
      <article>
        <section className="local-hero">
          <div className="wrap split">
            <div>
              <p className="eyebrow">BLOG ALUMIMEC</p>
              <h1>{post.title}</h1>
              <p className="muted">
                <time dateTime={post.date}>{formatDate(post.date)}</time>
                {" · Alumimec Estruturas Metálicas"}
              </p>
              <p>{post.intro}</p>
              <ContactActions
                subject={`Li o artigo "${post.title}" no blog da Alumimec e gostaria de uma consulta.`}
              />
            </div>
            <figure>
              <Photo
                src={post.image}
                width="800"
                height="533"
                alt={post.imageAlt}
              />
              <figcaption className="muted">
                Cobertura metálica para garagem de condomínio — Alumimec,
                (41) 99631-5885.
              </figcaption>
            </figure>
          </div>
        </section>
        <section className="section wrap">
          <div className="service-guide">
            {post.sections.map((section) => (
              <article key={section.title}>
                <h2>{section.title}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 48)}>{paragraph}</p>
                ))}
              </article>
            ))}
          </div>
        </section>
        <section className="section region">
          <div className="wrap">
            <p className="eyebrow">DÚVIDAS SOBRE O ASSUNTO</p>
            <h2>Perguntas frequentes.</h2>
            <div className="faq-list">
              {post.faqs.map((faq) => (
                <details key={faq.question}>
                  <summary>{faq.question}</summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
        <section className="section wrap">
          <h2>Continue lendo.</h2>
          <nav aria-label="Páginas relacionadas">
            {post.related.map((link) => (
              <a className="text-link" key={link.url} href={link.url}>
                {link.name} →
              </a>
            ))}
          </nav>
          <p>
            <a className="text-link" href="/blog">
              Todos os artigos do blog →
            </a>
          </p>
          <p>
            <a className="text-link" href="/#contato">
              Falar com a Alumimec →
            </a>
          </p>
        </section>
      </article>
    </>
  );
}
