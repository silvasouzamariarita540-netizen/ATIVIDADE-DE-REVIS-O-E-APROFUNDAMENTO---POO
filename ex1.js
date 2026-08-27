class Veiculos {
    constructor(nome, cargo, salario) {
        this.nome = nome;
        this.cargo = cargo;
        this.salario = salario;
    }
    apresentar(){
        console.log(`Olá, meu nome é ${this.nome}, trabalho como ${this.cargo} e tenho um salário de R$ ${this.salario}.`)
    }

        aumentarSalario(percentual) {
        this.salario = this.salario + (this.salario * percentual / 100);
    }
}


    var pessoa1 = new Funcionarios("Maria", "Médica", 5000);
    var pessoa2 = new Funcionarios("João", "Engenheiro", 6000);
    var pessoa3 = new Funcionarios("Ana", "Professora", 4500);

    pessoa1.aumentarSalario(10);
    pessoa2.aumentarSalario(15);
    pessoa3.aumentarSalario(5);

    pessoa1.apresentar();
    pessoa2.apresentar();
    pessoa3.apresentar();