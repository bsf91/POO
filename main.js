function Violao(marca, modelo, materialcordas) {
  this.marca = marca;
  this.modelo = modelo;
  this.materialcordas = materialcordas;

  this.timbre = function () {
    if (this.materialcordas === "aço") {
      return "Som metálico, brilhante e projetado";
    }
    if (this.materialcordas === "nylon") {
      return "Som suave, aveludado e quente";
    }
  };
}

function ViolaoClassico(marca, modelo) {
  Violao.call(this, marca, modelo, "nylon");
  this.estilo = "Clássico";
}

function ViolaoFolk(marca, modelo) {
  Violao.call(this, marca, modelo, "aço");
  this.estilo = "Folk";
}

const v1 = new ViolaoClassico("Yamaha", "C40");
const v2 = new ViolaoFolk("Tagima", "Dallas");
const v3 = new ViolaoFolk("Giannini", "GDC-1 CEQ");

console.log(`${v1.marca} (${v1.estilo}): ${v1.timbre()}`);
console.log(`${v2.marca} (${v2.estilo}): ${v2.timbre()}`);
console.log(`${v3.marca} (${v3.estilo}): ${v3.timbre()}`);
