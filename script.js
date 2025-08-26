const carrinhoCount = document.getElementById('carrinho-count');
const carrinhoItensContainer = document.getElementById('carrinho-itens');
const totalCarrinhoEl = document.getElementById('total-carrinho');
const btnFinalizar = document.getElementById('btn-finalizar');

const modalCarrinho = document.getElementById('modal-carrinho');
const btnAbrirCarrinho = document.getElementById('carrinho-link');
const btnFecharCarrinho = document.getElementById('fechar-carrinho');

let carrinho = {};

function atualizarCarrinho() {
  carrinhoItensContainer.innerHTML = '';

  let total = 0;
  let quantidadeItens = 0;

  for (const nome in carrinho) {
    const item = carrinho[nome];
    const itemTotal = item.preco * item.quantidade;
    total += itemTotal;
    quantidadeItens += item.quantidade;

    const divItem = document.createElement('div');
    divItem.classList.add('carrinho-item');
    divItem.innerHTML = `
      <span>${nome} x${item.quantidade}</span>
      <span>R$ ${itemTotal.toFixed(2).replace('.', ',')}</span>
      <button class="btn-remover" data-nome="${nome}" title="Remover um item">❌</button>
    `;

    carrinhoItensContainer.appendChild(divItem);
  }

  totalCarrinhoEl.textContent = `Total: R$ ${total.toFixed(2).replace('.', ',')}`;
  carrinhoCount.textContent = quantidadeItens;

  btnFinalizar.disabled = quantidadeItens === 0;

  // Adiciona eventos para remover itens
  const botoesRemover = document.querySelectorAll('.btn-remover');
  botoesRemover.forEach(btn => {
    btn.addEventListener('click', () => {
      const nome = btn.dataset.nome;
      if (carrinho[nome]) {
        carrinho[nome].quantidade--;
        if (carrinho[nome].quantidade <= 0) {
          delete carrinho[nome];
        }
        atualizarCarrinho();
      }
    });
  });
}

document.querySelectorAll('.btn-add').forEach(btn => {
  btn.addEventListener('click', () => {
    const nome = btn.dataset.nome;
    const preco = parseFloat(btn.dataset.preco);

    if (carrinho[nome]) {
      carrinho[nome].quantidade++;
    } else {
      carrinho[nome] = { preco: preco, quantidade: 1 };
    }
    atualizarCarrinho();
    abrirCarrinho(); // abre automaticamente ao adicionar
  });
});

btnFinalizar.addEventListener('click', () => {
  if (Object.keys(carrinho).length === 0) return alert('Seu carrinho está vazio!');

  let mensagem = 'Olá! Gostaria de fazer o pedido:\n\n';
  for (const nome in carrinho) {
    mensagem += `${nome} x${carrinho[nome].quantidade}\n`;
  }
  mensagem += `\nTotal: R$ ${Object.values(carrinho).reduce((acc, cur) => acc + cur.preco * cur.quantidade, 0).toFixed(2).replace('.', ',')}\n\nObrigado!`;

  const numeroWhatsApp = '5517991496548';
  const url = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensagem)}`;
  window.open(url, '_blank');
});

// Funções para abrir e fechar modal
function abrirCarrinho() {
  modalCarrinho.classList.remove('hidden');
  document.body.style.overflow = 'hidden'; // trava o scroll do fundo
}

function fecharCarrinho() {
  modalCarrinho.classList.add('hidden');
  document.body.style.overflow = 'auto';
}

btnAbrirCarrinho.addEventListener('click', (e) => {
  e.preventDefault();
  abrirCarrinho();
});

btnFecharCarrinho.addEventListener('click', fecharCarrinho);

// Fecha o modal ao clicar fora da área de conteúdo
modalCarrinho.addEventListener('click', (e) => {
  if (e.target === modalCarrinho) {
    fecharCarrinho();
  }
});
