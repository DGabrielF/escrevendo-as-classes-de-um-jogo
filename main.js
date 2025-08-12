class Hero {
  constructor (nome, idade, tipo) {
    this.nome = nome;
    this.idade = idade;
    this.tipo = tipo;
  }

  atacar() {
    const attackDispler = document.querySelector("div.attack-displayer");
    console.log(attackDispler)
    attackDispler.textContent = `o ${this.tipo} ${this.nome} atacou usando ${this.verificarTipo()}`
  }
  
  verificarTipo() {
    let output;
    switch (this.tipo) {
      case "guerreiro":
        output = "espada";
        break;
        
      case "mago":
        output = "magia";        
        break;
        
      case "monge":
        output = "artes marciais";
        break;
        
      case "ninja":
        output = "shuriken";
        break;
        
      default:
        break;
      }
      return output;
    }
  }
          
const player = new Hero("Gandalf", 890, "mago")

const attackButton = document.querySelector("button.attack");
console.log(attackButton)
attackButton.addEventListener("click", () => pegarDadosParaAtacar());

function pegarDadosParaAtacar() {
  const nome = document.querySelector("input#name").value;
  const idade = document.querySelector("input#age").value;
  const tipo = document.querySelector("select#type").value;


  const player = new Hero(nome, idade, tipo)

  player.atacar();
}