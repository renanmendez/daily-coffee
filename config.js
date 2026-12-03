window.SITE = {
  nome: "Daily Coffee",

  whatsapp: {
    numero: "5567996533583", // só dígitos, ex.: 5511999998888
    // Mensagem do botão flutuante
    mensagem: "Olá! Conheci a Daily Coffee pelo site e gostaria de saber mais sobre os cafés e as opções de compra.",
    // Mensagens dos botões do site (atributo data-wa="chave" no index.html)
    mensagens: {
      comprar: "Olá! Vim pelo site e quero comprar café da Daily Coffee.",
      graos: "Olá! Vim pelo site e quero comprar o café Daily Coffee em grãos.",
      moido: "Olá! Vim pelo site e quero comprar o café Daily Coffee moído.",
      clube: "Olá! Vim pelo site e quero conhecer as assinaturas do Clube Daily.",
      empresas: "Olá! Vim pelo site e quero saber sobre o fornecimento de café Daily Coffee para a minha empresa.",
      degustacao: "Olá! Vim pelo site e quero solicitar uma degustação Daily Coffee.",
      falar: "Olá! Conheci a Daily Coffee pelo site e gostaria de saber mais sobre os cafés e as opções de compra.",
    },
  },

  contato: {
    email: "{{EMAIL_DESTINO}}", // A CONFIRMAR pelo cliente
    // Opcional: chave do Web3Forms (https://web3forms.com). Se vazio, usa FormSubmit.
    web3formsChave: "",
    assunto: "Novo contato pelo site Daily Coffee",
  },

  frames: {
    total: 160, // valor impresso pelo fatiar_frames.sh
    desktop: "assets/frames/desktop/f_{n}.webp",
    mobile: "assets/frames/mobile/f_{n}.webp",
  },
};
