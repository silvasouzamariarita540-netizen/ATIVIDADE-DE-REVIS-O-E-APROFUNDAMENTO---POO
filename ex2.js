class Livros {
    constructor(titulo, autor, ano, disponivel) {
        this.titulo = titulo;
        this.autor = autor;
        this.ano = ano;
        this.disponivel = disponivel;
    }
    apresentar(){
        console.log(`Nome do livro: ${this.titulo}, autor: ${this.autor} e ano de publicação: ${this.ano}.`)
    }

    emprestar() {
       if (this.disponivel == true) {
            this.disponivel = false;
            console.log(`O livro "${this.titulo}" foi emprestado.`);
        } else {
            console.log(`O livro "${this.titulo}" não está disponível para empréstimo.`);
        }
    }

    devolver() {
        this.disponivel = true;
        console.log(`O livro "${this.titulo}" foi devolvido.`);
    }

}
    var livro1 = new Livros("Dom Casmurro", "Machado de Assis", 1899, true);
    var livro2 = new Livros("1984", "George Orwell", 1948, false);
    var livro3 = new Livros("O Senhor dos Anéis", "J.R.R. Tolkein", 1954, true);

    var livros = [livro1, livro2, livro3];

    livros.forEach(function(livro) {
    livro.apresentar();
});

    livro1.emprestar();   
    livro1.emprestar();   
    livro1.devolver();    
    livro1.emprestar();
 
   