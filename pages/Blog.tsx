import Photo from "../components/Photo";
import React from "react";
import { BLOG_POSTS, blogPath } from "../blog-posts";
import EnhancedSEO from "../components/EnhancedSEO";

const formatDate = (iso: string) =>
  new Date(`${iso}T12:00:00-03:00`).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

export default function Blog() {
  return (
    <>
      <EnhancedSEO
        title="Blog | Alumimec Estruturas Metálicas"
        description="Artigos da Alumimec sobre coberturas metálicas, galpões, mezaninos e estruturas em Curitiba e região: materiais, projetos e como funciona o orçamento."
        canonical="/blog"
        ogImage="/cobertura-garagem-condominio.jpg"
        breadcrumbs={[
          { name: "Início", url: "/" },
          { name: "Blog", url: "/blog" },
        ]}
      />
      <nav className="wrap breadcrumb" aria-label="Você está aqui">
        <a href="/">Início</a> / Blog
      </nav>
      <section className="local-hero">
        <div className="wrap split">
          <div>
            <p className="eyebrow">BLOG ALUMIMEC</p>
            <h1>Blog Alumimec</h1>
            <p>
              Artigos sobre coberturas metálicas, galpões, mezaninos e
              estruturas em Curitiba e região: materiais, projetos e como
              funciona o orçamento.
            </p>
          </div>
        </div>
      </section>
      <section className="section wrap">
        <div className="service-guide">
          {BLOG_POSTS.map((post) => (
            <article key={post.slug}>
              <figure>
                <Photo
                  src={post.image}
                  width="800"
                  height="533"
                  alt={post.imageAlt}
                />
              </figure>
              <h2>
                <a href={blogPath(post.slug)}>{post.title}</a>
              </h2>
              <p className="muted">
                <time dateTime={post.date}>{formatDate(post.date)}</time>
              </p>
              <p>{post.description}</p>
              <p>
                <a className="text-link" href={blogPath(post.slug)}>
                  Ler o artigo →
                </a>
              </p>
            </article>
          ))}
        </div>
      </section>
      <section className="section wrap">
        <h2>Serviços da Alumimec</h2>
        <p>
          Conheça as soluções em estruturas metálicas para o seu projeto.
        </p>
        <nav aria-label="Serviços">
          <a className="text-link" href="/servicos/coberturas-metalicas">
            Coberturas Metálicas →
          </a>{" "}
          <a className="text-link" href="/servicos/galpoes-industriais">
            Galpões Industriais →
          </a>{" "}
          <a className="text-link" href="/servicos/mezaninos-metalicos">
            Mezaninos Metálicos →
          </a>{" "}
          <a className="text-link" href="/servicos/estruturas-residenciais">
            Estruturas Residenciais →
          </a>
        </nav>
      </section>
    </>
  );
}
