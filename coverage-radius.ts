export const RADIUS_PATH = "/atendimento/parana-santa-catarina-ate-100-km-de-curitiba";
export const RADIUS_TITLE = "Cidades de PR e SC até 100 km de Curitiba | Alumimec";
export const RADIUS_DESCRIPTION = "Diretório de municípios do Paraná e Santa Catarina por distância em linha reta de Curitiba. Prepare a consulta de estruturas metálicas pelo CEP e pelo endereço da obra.";

export const COORDINATE_SOURCE = "https://github.com/kelvins/municipios-brasileiros/blob/main/csv/municipios.csv";
export const CORRECTIONS = [
  { name: "Cerro Azul", source: "https://geoftp.ibge.gov.br/cartas_e_mapas/mapas_municipais/colecao_de_mapas_municipais/2020/PR/cerro_azul/4105201_MM.pdf#page=1" },
  { name: "Itapoá", source: "https://geoftp.ibge.gov.br/cartas_e_mapas/mapas_para_fins_de_levantamentos_estatisticos/censo_demografico_2022/mapas_urbanos_estatisticos/SC/itapoa_4208450/420845005/itapoa_420845005_itapoa_05_mue_a0.pdf#page=1" },
];
const raw: [string, string, "PR" | "SC", number, number][] = [
  [
    "4106902",
    "Curitiba",
    "PR",
    -25.4195,
    -49.2646
  ],
  [
    "4119152",
    "Pinhais",
    "PR",
    -25.4429,
    -49.1927
  ],
  [
    "4100400",
    "Almirante Tamandaré",
    "PR",
    -25.3188,
    -49.3037
  ],
  [
    "4125506",
    "São José dos Pinhais",
    "PR",
    -25.5313,
    -49.2031
  ],
  [
    "4105805",
    "Colombo",
    "PR",
    -25.2925,
    -49.2262
  ],
  [
    "4104253",
    "Campo Magro",
    "PR",
    -25.3687,
    -49.4501
  ],
  [
    "4120804",
    "Quatro Barras",
    "PR",
    -25.3673,
    -49.0763
  ],
  [
    "4119509",
    "Piraquara",
    "PR",
    -25.4422,
    -49.0624
  ],
  [
    "4101804",
    "Araucária",
    "PR",
    -25.5859,
    -49.4047
  ],
  [
    "4111258",
    "Itaperuçu",
    "PR",
    -25.2193,
    -49.3454
  ],
  [
    "4104006",
    "Campina Grande do Sul",
    "PR",
    -25.3044,
    -49.0551
  ],
  [
    "4122206",
    "Rio Branco do Sul",
    "PR",
    -25.1892,
    -49.3115
  ],
  [
    "4104204",
    "Campo Largo",
    "PR",
    -25.4525,
    -49.529
  ],
  [
    "4107652",
    "Fazenda Rio Grande",
    "PR",
    -25.6624,
    -49.3073
  ],
  [
    "4103107",
    "Bocaiúva do Sul",
    "PR",
    -25.2066,
    -49.1141
  ],
  [
    "4106209",
    "Contenda",
    "PR",
    -25.6788,
    -49.535
  ],
  [
    "4114302",
    "Mandirituba",
    "PR",
    -25.777,
    -49.3282
  ],
  [
    "4102307",
    "Balsa Nova",
    "PR",
    -25.5804,
    -49.6291
  ],
  [
    "4116208",
    "Morretes",
    "PR",
    -25.4744,
    -48.8345
  ],
  [
    "4127882",
    "Tunas do Paraná",
    "PR",
    -24.9731,
    -49.0879
  ],
  [
    "4101200",
    "Antonina",
    "PR",
    -25.4386,
    -48.7191
  ],
  [
    "4121208",
    "Quitandinha",
    "PR",
    -25.8734,
    -49.4973
  ],
  [
    "4127601",
    "Tijucas do Sul",
    "PR",
    -25.9311,
    -49.195
  ],
  [
    "4113205",
    "Lapa",
    "PR",
    -25.7671,
    -49.7168
  ],
  [
    "4100301",
    "Agudos do Sul",
    "PR",
    -25.9899,
    -49.3343
  ],
  [
    "4120101",
    "Porto Amazonas",
    "PR",
    -25.54,
    -49.8946
  ],
  [
    "4105201",
    "Cerro Azul",
    "PR",
    -24.82,
    -49.26
  ],
  [
    "4117701",
    "Palmeira",
    "PR",
    -25.4257,
    -50.007
  ],
  [
    "4104105",
    "Campo do Tenente",
    "PR",
    -25.98,
    -49.6844
  ],
  [
    "4118204",
    "Paranaguá",
    "PR",
    -25.5161,
    -48.5225
  ],
  [
    "4119103",
    "Piên",
    "PR",
    -26.0965,
    -49.4336
  ],
  [
    "4205803",
    "Garuva",
    "SC",
    -26.0292,
    -48.852
  ],
  [
    "4119954",
    "Pontal do Paraná",
    "PR",
    -25.6735,
    -48.5111
  ],
  [
    "4115705",
    "Matinhos",
    "PR",
    -25.8237,
    -48.549
  ],
  [
    "4109609",
    "Guaratuba",
    "PR",
    -25.8817,
    -48.5752
  ],
  [
    "4203303",
    "Campo Alegre",
    "SC",
    -26.195,
    -49.2676
  ],
  [
    "4100202",
    "Adrianópolis",
    "PR",
    -24.6606,
    -48.9922
  ],
  [
    "4122305",
    "Rio Negro",
    "PR",
    -26.095,
    -49.7982
  ],
  [
    "4215802",
    "São Bento do Sul",
    "SC",
    -26.2495,
    -49.3831
  ],
  [
    "4210100",
    "Mafra",
    "SC",
    -26.1159,
    -49.8086
  ],
  [
    "4109500",
    "Guaraqueçaba",
    "PR",
    -25.3071,
    -48.3204
  ],
  [
    "4128633",
    "Doutor Ulysses",
    "PR",
    -24.5665,
    -49.4219
  ],
  [
    "4215000",
    "Rio Negrinho",
    "SC",
    -26.2591,
    -49.5177
  ],
  [
    "4119905",
    "Ponta Grossa",
    "PR",
    -25.0916,
    -50.1668
  ],
  [
    "4208450",
    "Itapoá",
    "SC",
    -26.08,
    -48.61
  ]
];
export const RADIUS_ORIGIN = { latitude: -25.4195, longitude: -49.2646 };
const rad = (n: number) => n * Math.PI / 180;
const distanceKm = (lat: number, lon: number) => {
  const a = Math.sin(rad(lat - RADIUS_ORIGIN.latitude) / 2) ** 2 +
    Math.cos(rad(lat)) * Math.cos(rad(RADIUS_ORIGIN.latitude)) *
    Math.sin(rad(lon - RADIUS_ORIGIN.longitude) / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
};
export const RADIUS_CITIES = raw.map(([code, city, state, latitude, longitude]) => ({
  code, city, state, km: distanceKm(latitude, longitude),
})).filter((item) => item.km <= 100).sort((a, b) => a.km - b.km);
