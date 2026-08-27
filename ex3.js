class Veiculos { 
    constructor(marca, modelo, ano, velocidade) { 
        this.marca = marca; 
        this.modelo = modelo; 
        this.ano = ano; 
        this.velocidade = velocidade; 
    } 

    acelerar(){ 
        this.velocidade += 10; 
        console.log(`O ${this.marca} ${this.modelo} está acelerando.`); 
    } 

    frear() { 
        if (this.velocidade >= 10) { 
            this.velocidade -= 10; 
        } else { 
            this.velocidade = 0; 
        }

        console.log(`O ${this.marca} ${this.modelo} está freando.`);
    }

    alterarVelocidade(valor) {
        this.velocidade = valor;
    }
 
    mostrarDados() { 
        console.log(`O ${this.marca} ${this.modelo} (${this.ano}) está com velocidade de ${this.velocidade} km/h.`); 
    } 
} 

var veiculo1 = new Veiculos("Toyota", "Corolla", 2020, 0); 
var veiculo2 = new Veiculos("Honda", "Civic", 2019, 0); 
var veiculo3 = new Veiculos("Ford", "Mustang", 2021, 0); 


console.log("Velocidade antes:", veiculo1.velocidade);

veiculo1.acelerar(); 
veiculo1.acelerar(); 
veiculo1.acelerar(); 

console.log("Velocidade depois de acelerar:", veiculo1.velocidade);

veiculo1.frear();
veiculo1.frear();

console.log("Velocidade depois de frear:", veiculo1.velocidade);


veiculo1.alterarVelocidade(80);

console.log("Velocidade depois de alterar:", veiculo1.velocidade);

veiculo1.mostrarDados();
veiculo2.mostrarDados();
veiculo3.mostrarDados(); 

console.log("Velocidade depois de acelerar:", veiculo1.velocidade);

veiculo1.frear();
veiculo1.frear();

console.log("Velocidade depois de frear:", veiculo1.velocidade);

veiculo1.mostrarDados();
veiculo2.mostrarDados();
veiculo3.mostrarDados();