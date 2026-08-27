// Maria Rita 
class Aluno {
    constructor(nome, matricula, nota1, nota2, nota3) {
        this.nome = nome;
        this.matricula = matricula;
        this.nota1 = nota1;
        this.nota2 = nota2;
        this.nota3 = nota3;
    }

    calcularMedia() {
        return (this.nota1 + this.nota2 + this.nota3) / 3;
    }

    verificarSituacao() {
        var media = this.calcularMedia();

        if (media >= 7) {
            console.log(`O aluno ${this.nome} está aprovado.`);
        } else if (media >= 5) {
            console.log(`O aluno ${this.nome} está de recuperação.`);
        } else {
            console.log(`O aluno ${this.nome} está reprovado.`);
        }
    }

    apresentar() {
        console.log(`Nome: ${this.nome}`);
        console.log(`Matrícula: ${this.matricula}`);
        console.log(`Nota 1: ${this.nota1}`);
        console.log(`Nota 2: ${this.nota2}`);
        console.log(`Nota 3: ${this.nota3}`);
        console.log(`Média: ${this.calcularMedia().toFixed(2)}`);
        this.verificarSituacao();
    }
}

var aluno1 = new Aluno("Julia", 66, 10, 1, 88);
var aluno2 = new Aluno("Zucare", 123, 9, 5, 6);
var aluno3 = new Aluno("Nicole", 333, 18, 7, 12);
var aluno4 = new Aluno("Maria", 567, 6, 2, 7);
var aluno5 = new Aluno("Murilo", 987, 67, 87, 77);
var aluno6 = new Aluno("Victoria", 678, 5, 19, 11);


var alunos = [aluno1, aluno2, aluno3, aluno4, aluno5, aluno6];

alunos.forEach(function(aluno) {
    aluno.apresentar();
});