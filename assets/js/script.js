const btnAdicionar = document.querySelector("#btnAdd");
const formAdicionar = document.querySelector("#formAdd");
const lista = document.querySelector("ul");
const warning = document.querySelector(".warning");
const closeWarning = document.querySelector(".close");

btnAdicionar.addEventListener("click", function (e) {
  e.preventDefault();

  if (formAdicionar.value === "") {
    alert("Por favor, digite um item para adicionar");
    return;
  }

  const value = formAdicionar.value;

  const novoItem = `
    <li>
      <label class="checkbox-container">
        <input type="checkbox" />
        <span class="custom-checkbox"></span>
        ${value}
      </label>
      <img class="trash" src="./assets/icons/trash.svg" alt="Lixeira">
    </li>
  `;

  lista.innerHTML = novoItem + lista.innerHTML;
  formAdicionar.value = "";
});

// função para deletar itens da lista
lista.addEventListener("click", function (e) {
  if (e.target.classList.contains("trash")) {
    e.target.parentElement.remove();

    // mostra warning
    warning.classList.remove("hidden");

    // esconde depois de 5 segundos
    setTimeout(() => {
      warning.classList.add("hidden");
    }, 3000);

    // Remove o warning ao clicar
    closeWarning.addEventListener("click", function (e) {
      if (e.target.classList.contains("close")) {
        e.target.parentElement.remove();
      }
    });
  }
});
