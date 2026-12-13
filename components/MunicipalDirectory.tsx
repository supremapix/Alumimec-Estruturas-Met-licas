import React, { useState } from "react";
import territory from "../data/territories.json";
import { LOCAL_GUIDES } from "../local-guides";
import { neighborhoodPath } from "../routes";
const popularCuritiba = ["Vila Nossa Senhora da Luz","Vila Verde","Vila Sandra","Conjunto Caiuá","Vila Barigui","Vila Sabará","Vila Torres","Vila Osternack","Vila Pantanal","Vila Oficinas"];
import { whatsapp } from "./ContactActions";
const normalize = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
export default function MunicipalDirectory({ city }: { city: string }) {
  const [query, setQuery] = useState("");
  const data = territory.municipalities.find((m) => m.city === city);
  if (!data?.names.length) return null;
  const curitiba = city === "Curitiba";
  const names = data.names
    .map((n) => n.name === "Botiatuvinha" && curitiba ? { ...n, name: "Butiatuvinha" } : n)
    .filter((n) => normalize(n.name).includes(normalize(query).trim()));
  const popular = curitiba ? popularCuritiba.filter((name) => normalize(name).includes(normalize(query).trim())) : [];
  return (
    <section className="section wrap" id="bairros">
      <p className="eyebrow">IDENTIFIQUE O ENDEREÇO DA OBRA</p>
      <h2>
        {["malha-ibge", "lei-municipal"].includes(data.classification)
          ? curitiba ? "75 bairros oficiais de " : "Bairros de "
          : "Localidades e referências de "}
        {city}
      </h2>
      <p>
        Referências da {data.sourceLabel}. Nomes de loteamentos e regiões
        populares podem ser diferentes do bairro cadastrado. A Alumimec atende
        estas localidades por deslocamento ao local da obra. Informe o endereço
        para avaliar o projeto, o acesso e combinar o atendimento.
      </p>
      <p>{data.scopeNote}</p>
      <p>
        <a href={data.source}>Consultar fonte oficial</a>. Informe rua, número e
        CEP, especialmente quando o mesmo nome existir em municípios diferentes.
      </p>
      <label htmlFor="bairro-search">
        Buscar referência
        <input
          id="bairro-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Digite o bairro ou referência"
        />
      </label>
      <p role="status">{names.length} referências na lista principal{curitiba ? ` e ${popular.length} nomes populares na seleção` : ""}.</p>
      <ul className="territory-list">
        {names.map((n) => {
          const guide = LOCAL_GUIDES.find(
            (g) => g.city === city && normalize(g.name) === normalize(n.name),
          );
          return (
            <li key={n.name}>
              <h3>{n.name}</h3>
              {"kind" in n && <p>{String(n.kind)}</p>}
              <p>
                {city} · referência {data.year}
              </p>
              {(guide || curitiba) && (
                <a className="text-link" href={guide?.path ?? neighborhoodPath(n.name)}>
                  Ver página de {n.name}
                </a>
              )}
              <a
                className="text-link"
                href={whatsapp(
                  `Quero consultar um projeto em ${n.name}, ${city}. Vou informar rua, CEP, fotos e finalidade da estrutura.`,
                )}
                target="_blank"
                rel="noreferrer"
              >
                Consultar projeto em {n.name}
              </a>
            </li>
          );
        })}
      </ul>
      {curitiba && (
        <div className="coverage-note" id="localidades-populares">
          <h3>Nomes populares, vilas e conjuntos de Curitiba</h3>
          <p>Esta é uma seleção de referências de uso local. Não são bairros oficiais separados; use também o bairro cadastrado e o CEP.</p>
          {popular.length > 0 && <ul className="territory-list">
            {popular.map((name) => <li key={name}><a className="text-link" href={neighborhoodPath(name)}>{name}</a></li>)}
          </ul>}
          <p>Referências: <a href="https://www.curitiba.pr.gov.br/noticias/armazem-da-familia-nossa-senhora-da-luz-e-reaberto-apos-revitalizacao/84911">Prefeitura de Curitiba</a>, <a href="https://imap.curitiba.pr.gov.br/estrutura/SME-60-67.pdf#page=8">rede municipal da CIC</a> e <a href="https://www.urbs.curitiba.pr.gov.br/portal/equipamentos/terminais-de-onibus/">URBS</a>.</p>
        </div>
      )}
      {!names.length && !popular.length && (
        <p>
          O nome pode ser popular ou ter outra classificação. Envie o endereço
          completo para a equipe localizar a consulta.
        </p>
      )}
    </section>
  );
}
