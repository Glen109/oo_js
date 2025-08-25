function Humano(nome, classe, constituicao) {
    this.nome = nome;
    this.work = classe;
    let _constituicao = constituicao;

    this.getConstituicao = function() {
        return _constituicao;
    }

    this.setConstituicao = function(valor) {
        if (typeof valor === 'number') {
            _constituicao = valor;
        }
    }

    this.aumento = function(xp) {
        _constituicao += xp;
    }
}

function Mercenario(nome, constituicao) {
    const constituicaoInicial = typeof constituicao === 'number' ? constituicao : 15;
    Humano.call(this, nome, "Mercenario", constituicaoInicial);

    this.aumento = function(xp) {
        const bonus = xp * 1.5;
        this.setConstituicao(this.getConstituicao() + bonus);
    }
}

const Humano1 = new Humano("Roberto", "Pedreiro", 10);
const Humano2 = new Mercenario("Paulo", 20);

Humano1.aumento(20);
console.log(Humano1.getConstituicao());

Humano2.aumento(100);
console.log(Humano2.getConstituicao());

function Paladino(nome, constituicao) {
    const constituicaoInicial = typeof constituicao === 'number' ? constituicao : 50;
    Humano.call(this, nome, "Paladino", constituicaoInicial);


    this.aumento = function(xp) {
        const bonus = xp * 1.5;
        this.setConstituicao(this.getConstituicao() + bonus);
        this.poderSagrado = bonus / 2;
    }
}

const Humano3 = new Paladino("Ana", 70);
Humano3.aumento(150);
console.log(Humano3.getConstituicao(), Humano3.poderSagrado);