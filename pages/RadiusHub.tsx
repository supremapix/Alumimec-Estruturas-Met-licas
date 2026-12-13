import React, { useState } from "react";
import EnhancedSEO from "../components/EnhancedSEO";
import ContactActions, { whatsapp } from "../components/ContactActions";
import { CITIES, SERVICES } from "../constants";
import { cityPath, servicePath } from "../routes";
import { COORDINATE_SOURCE, CORRECTIONS, RADIUS_CITIES, RADIUS_PATH, RADIUS_TITLE, RADIUS_DESCRIPTION } from "../coverage-radius";
const normalize = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
const metropolitan = new Set(CITIES);
const kmDisplay = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 1 });
export default function RadiusHub() {
  const [query, setQuery] = useState("");
  const [scope, setScope] = useState("all");
  const cities = RADIUS_CITIES.filter((c) => (scope === "all" || scope === c.state) && normalize(c.city).includes(normalize(query)));
  return (
    <>
      <EnhancedSEO title={RADIUS_TITLE} description={RADIUS_DESCRIPTION} canonical={RADIUS_PATH} breadcrumbs={[{ name:"Início",url:"/" },{ name:"Atendimento",url:"/atendimento" },{ name:"Paraná e Santa Catarina",url:RADIUS_PATH }]} />
      <nav className="wrap breadcrumb" aria-label="Você está aqui"><a href="/">Início</a> / <a href="/atendimento">Atendimento</a> / Paraná e Santa Catarina</nav>
      <section className="section wrap coverage-explorer">
        <p className="eyebrow">CONSULTA POR ENDEREÇO</p>
        <h1>Cidades de Paraná e Santa Catarina até 100 km de Curitiba</h1>
        <p>Use a lista para preparar uma consulta de galpão, cobertura ou outra estrutura metálica. A sede da Alumimec continua em São José dos Pinhais. Fora da cobertura anunciada, confirme primeiro se o deslocamento e o tipo de obra são viáveis.</p>
        <div className="coverage-note">
          <h2>Como foi calculado</h2>
          <p>A distância é aproximada, em linha reta do ponto de referência de Curitiba até o ponto de cada município. Não é distância rodoviária, não mede a extensão de cada município e não confirma visita, frete ou atendimento. Mesmo perto da divisa, é o CEP da obra que orienta a avaliação.</p>
          <p>Fontes: <a href={COORDINATE_SOURCE}>base pública de coordenadas com códigos municipais do IBGE</a>. Pontos revisados nos mapas do IBGE para {CORRECTIONS.map((entry, i) => <React.Fragment key={entry.name}>{i > 0 && " e "}<a href={entry.source}>{entry.name}</a></React.Fragment>)}.</p>
        </div>
        <ContactActions subject="Quero consultar a viabilidade do atendimento para uma obra. Vou informar cidade, estado, endereço e CEP." />
        <div className="coverage-filters">
          <label htmlFor="radius-query">Buscar município<input id="radius-query" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Ex.: Itapoá, Lapa, Curitiba" /></label>
          <label htmlFor="radius-scope">Estado<select id="radius-scope" value={scope} onChange={(event) => setScope(event.target.value)}><option value="all">PR e SC</option><option value="PR">Paraná</option><option value="SC">Santa Catarina</option></select></label>
        </div>
        <p role="status">{cities.length} {cities.length === 1 ? "município encontrado" : "municípios encontrados"}.</p>
        {(["PR","SC"] as const).map((state) => {
          const group = cities.filter((c) => c.state === state);
          return group.length ? <section key={state} aria-labelledby={"radius-" + state}><h2 id={"radius-" + state}>{state === "PR" ? "Paraná" : "Santa Catarina"}</h2>
            <ul className="territory-list coverage-cards">{group.map((c) => <li key={c.code}>
              <h3>{c.city}/{c.state}</h3>
              <p className="coverage-distance">{kmDisplay.format(c.km)} km em linha reta{metropolitan.has(c.city) ? " · Região Metropolitana de Curitiba" : ""}</p>
              {metropolitan.has(c.city) && <a className="text-link" href={cityPath(c.city) + "#bairros"}>Ver bairros e referências de {c.city} →</a>}
              <a className="text-link" href={whatsapp(`Quero consultar uma obra em ${c.city}/${c.state}. Vou enviar bairro, rua, CEP e finalidade da estrutura para confirmar a viabilidade.`)} target="_blank" rel="noopener noreferrer">Consultar obra em {c.city} ↗</a>
            </li>)}</ul>
          </section> : null;
        })}
        {!cities.length && <p>Se o nome não aparecer, informe o endereço completo para a equipe avaliar a localização e o deslocamento.</p>}
      </section>
      <section className="section wrap"><h2>Escolha o serviço para a obra</h2>
        <nav className="territory-list" aria-label="Serviços da Alumimec">{SERVICES.map((s) => <a key={s.id} className="text-link" href={servicePath(s.title)}>{s.title} →</a>)}</nav>
        <p><a className="text-link" href="/atendimento">Voltar ao diretório de Curitiba e região →</a></p>
      </section>
    </>
  );
}
