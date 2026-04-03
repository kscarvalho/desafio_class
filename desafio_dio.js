class heroi{
  constructor(nome, tipo, idade) {
    this.nome = nome;
    this.tipo = tipo;
    this.idade = idade;
  }
  atacar(){

    let ataque = ""

    //ESTRUTURA DE DECISÃO
    if (this.tipo === "mago") {
      ataque = "magia";
    } else if (this.tipo === "guerreiro") {
      ataque = "espada";
    } else if (this.tipo === "monge") {
      ataque = "artes marciais";
    } else if (this.tipo === "ninja") {
      ataque = "shuriken";
    } else {
      ataque = "ataque desconhecido";
    }
    const paragrafo = document.createElement("p")
    
    document.body.innerHTML += `<p>O ${this.nome}, ${this.tipo}, de idade ${this.idade}, atacou usando ${ataque}</p>`
  }

}

//CRIANDO OBJETOS
let heroi1 = new heroi("Francisco", "mago", 100);
let heroi2 = new heroi("Klebio", "guerreiro", 50);
let heroi3 = new heroi("Rafael", "monge", 89);
let heroi4 = new heroi("Ana", "ninja", 66);


//CHAMANDO O MÉTODO
heroi1.atacar()
heroi2.atacar()
heroi3.atacar()
heroi4.atacar()

