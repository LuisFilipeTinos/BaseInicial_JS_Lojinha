  // LISTA DE PRODUTOS (ARRAY FIXO)
  const produtos = [
    { id: 1, nome: "Notebook", preco: 3000 },
    { id: 2, nome: "Mouse", preco: 100 },
    { id: 3, nome: "Teclado", preco: 200 }
  ];

  // CARRINHO (ARRAY PRINCIPAL)
  let carrinho = [];

  function renderizarProdutos() {
    const lista = document.getElementById("productList");
    lista.innerHTML = "";

    produtos.forEach(p => {
      const div = document.createElement("div");
      div.className = "product";

      div.innerHTML = `
        <span>${p.nome} - R$ ${p.preco}</span>
        <button onclick="adicionarAoCarrinho(${p.id})">Adicionar</button>
      `;

      lista.appendChild(div);
    });
  }
  
  // INICIALIZAÇÃO
  renderizarProdutos();