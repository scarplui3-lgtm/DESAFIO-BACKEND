const licencas = require("../data/licencas");

function listarLicencas(filtros = {}) {
  let resultado = [...licencas];

  // filtro por status
  if (filtros.status) {
    resultado = resultado.filter(
      (licenca) =>
        licenca.status.toLowerCase() ===
        filtros.status.toLowerCase()
    );
  }

  // filtro por produto
  if (filtros.produto) {
    resultado = resultado.filter(
      (licenca) =>
        licenca.produto.toLowerCase() ===
        filtros.produto.toLowerCase()
    );
  }

  // filtro por plano
  if (filtros.plano) {
    resultado = resultado.filter(
      (licenca) =>
        licenca.plano.toLowerCase() ===
        filtros.plano.toLowerCase()
    );
  }

  // filtro por renovacao automatica
  if (filtros.renovacaoAuto) {
    resultado = resultado.filter(
      (licenca) =>
        licenca.renovacaoAuto.toString() ===
        filtros.renovacaoAuto
    );
  }

  return resultado;
}

  //filtro de busca por ID
function buscarLicencaPorId(id) {
  return licencas.find(
    (licenca) => licenca.id === Number(id)
  );
}

  //Busca de licenças á vencer
function listarLicencasVencendo(dias) {
  const hoje = new Date();

  return licencas
    // seleciona licenças ativas
    .filter((licenca) => licenca.status === "ativa")

    // adiciona diasParaExpirar
    .map((licenca) => {
      const dataExpiracao = new Date(
        licenca.expiracao
      );

      const diferencaMs =
        dataExpiracao - hoje;

      const diasParaExpirar = Math.ceil(
        diferencaMs / (1000 * 60 * 60 * 24)
      );

      return {
        ...licenca,
        diasParaExpirar,

        // percentual de uso dos canais
        percentualUso:
          (
            (licenca.canaisEmUso /
              licenca.quantidadeCanais) *
            100
          ).toFixed(1) + "%",
      };
    })

    // apenas dentro do limite
    .filter(
      (licenca) =>
        licenca.diasParaExpirar >= 0 &&
        licenca.diasParaExpirar <= dias
    )

    // ordenar por expiração
    .sort(
      (a, b) =>
        new Date(a.expiracao) -
        new Date(b.expiracao)
    );
}

function gerarResumo() {
  const totalLicencas = licencas.length;

  const porStatus = {
    ativa: 0,
    expirada: 0,
    suspensa: 0,
  };

  let receitaMensalAtiva = 0;

  licencas.forEach((licenca) => {
    // contar status
    if (
      porStatus[licenca.status] !== undefined
    ) {
      porStatus[licenca.status]++;
    }

    // somar receita das ativas
    if (licenca.status === "ativa") {
      receitaMensalAtiva +=
        licenca.valorMensal;
    }
  });

  return {
    totalLicencas,
    porStatus,
    receitaMensalAtiva,
  };
}

module.exports = {
  buscarLicencaPorId,
  gerarResumo,
  listarLicencas,
  listarLicencasVencendo,
};