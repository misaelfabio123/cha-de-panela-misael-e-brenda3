import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore, collection, doc, setDoc, deleteDoc, onSnapshot } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyA-er_JSlMdZLl44hCezwC750cpkVryx6w",
  authDomain: "cha-de-panela-mil.firebaseapp.com",
  projectId: "cha-de-panela-mil",
  storageBucket: "cha-de-panela-mil.firebasestorage.app",
  messagingSenderId: "697503042552",
  appId: "1:697503042552:web:436b919d4284db9430a40d"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const presentes = [
"Aparelho de jantar",
"Assadeiras tam. variado",
"Conjunto de panelas antiaderentes",
"Panela de pressão",
"Frigideiras antiaderentes",
"Forma de bolo pudim",
"Conjunto de sobremesa",
"Jogo de copos",
"Jogo de taças",
"Jogo de talheres",
"Faqueiro cozinha",
"Faqueiro churrasco",
"Kit utensílios silicone",
"Escorredor louça inox",
"Escorredor arroz",
"Tábua de carne",
"Ralador abridor",
"Espremedor",
"Panos de prato",
"Cafeteira preto",
"Chaleira",
"Bule",
"Garrafa água",
"Garrafa térmica",
"Jarra suco com tampa",
"Espremedor de suco preto",
"Sanduicheira preto ou inox",
"Liquidificador preto ou inox",
"Batedeira preto",
"Kit mantimentos hermético tampa bambu",
"Porta tempero vidro",
"Moedor sal e pimenta",
"Potes variados",
"Galheteiro",
"Saladeira fruteira",
"Copo medidor",
"Kit peneiras",
"Lixeira cozinha",
"Lençol com elástico cama box",
"Jogo de cama",
"Fronhas",
"Travesseiros",
"Manta",
"Cobertor",
"Edredom",
"Cobre leito",
"Colcha",
"Espelho",
"Almofadas",
"Manta grande para sofá",
"Cortina com blecaute",
"Tábua de passar roupa",
"Ferro de passar",
"Varal de chão",
"Jogo de toalha de banho",
"Toalha de rosto",
"Jogo de tapete banheiro",
"Tapete banheiro antiderrapante",
"Lixeira banheiro",
"Cesto para roupa suja",
"Kit lavabo"
];

const lista = document.getElementById("lista");
const presentesRef = collection(db, "presentes");

onSnapshot(presentesRef, (snapshot) => {

  const escolhidos = {};

  snapshot.forEach(doc => {
    escolhidos[doc.id] = doc.data().nome;
  });

  render(escolhidos);

});

function render(escolhidos) {

  lista.innerHTML = "";

  presentes.forEach(presente => {

    const div = document.createElement("div");
    div.className = "item";

    const titulo = document.createElement("h3");
    titulo.textContent = presente;
    div.appendChild(titulo);

    if (escolhidos[presente]) {

      div.classList.add("selecionado");

      const p = document.createElement("p");
      p.textContent = "✔ Escolhido por " + escolhidos[presente];

      const botao = document.createElement("button");
      botao.textContent = "Desmarcar";

      botao.addEventListener("click", async () => {

        await deleteDoc(doc(db, "presentes", presente));

      });

      div.appendChild(p);
      div.appendChild(botao);

    } else {

      const input = document.createElement("input");
      input.type = "text";
      input.placeholder = "Seu nome";

      const botao = document.createElement("button");
      botao.textContent = "Confirmar";

      botao.addEventListener("click", async () => {

        const nome = input.value.trim();

        if (!nome) {
          alert("Digite seu nome");
          return;
        }

        await setDoc(doc(db, "presentes", presente), {
          nome: nome
        });

      });

      div.appendChild(input);
      div.appendChild(botao);

    }

    lista.appendChild(div);

  });

}