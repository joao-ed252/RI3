class Cliente {
    #cpf
    constructor(nome, cpf, endereco) {
        this.nome = nome
        this.endereco = endereco
        this.telefones = new Set()
        this.#cpf = cpf
    }

    getCpf() {
        return this.#cpf;
    }
    getNomeUpper() {
        return this.nome.toUpperCase();
    }
    getNomeLower() {
        return this.nome.toLowerCase();
    }

    detalhe() {
        let texto = `Nome: ${this.nome}\n`;
        texto += `Estado: ${this.endereco.estado} | Cidade: ${this.endereco.cidade} | Rua: ${this.endereco.rua}, Nº: ${this.endereco.numero}\n`;
        this.telefones.forEach(tel => {
            texto += `Telefone -> DDD: ${tel.ddd} Número: ${tel.numero}\n`;
        });
        return texto;
    }
}

class Telefone {
    constructor(ddd, numero) {
        this.ddd = ddd
        this.numero = numero
    }

    getDddUpper() {
        return this.ddd.toString().toUpperCase();
    }
    getDddLower() {
        return this.ddd.toString().toLowerCase();
    }
}

class Endereco {
    constructor(estado, cidade, rua, numero) {
        this.estado = estado
        this.cidade = cidade
        this.rua = rua
        this.numero = numero
    }

    getEstadoUpper() { return this.estado.toUpperCase(); }
    getEstadoLower() { return this.estado.toLowerCase(); }
    getCidadeUpper() { return this.cidade.toUpperCase(); }
    getCidadeLower() { return this.cidade.toLowerCase(); }
    getRuaUpper() { return this.rua.toUpperCase(); }
    getRuaLower() { return this.rua.toLowerCase(); }
    getNumeroUpper() { return this.numero.toString().toUpperCase(); }
    getNumeroLower() { return this.numero.toString().toLowerCase(); }
}

class Empresa {
    #cnpj
    constructor(razaoSocial, nomeFantasia, cnpj, endereco) {
        this.endereco = endereco
        this.nomeFantasia = nomeFantasia
        this.razaoSocial = razaoSocial
        this.#cnpj = cnpj
        this.clientes = new Set()
        this.telefones = new Set()
    }

    getNomeFantasiaUpper() { return this.nomeFantasia.toUpperCase(); }
    getNomeFantasiaLower() { return this.nomeFantasia.toLowerCase(); }
    getRazaoSocialUpper() { return this.razaoSocial.toUpperCase(); }
    getRazaoSocialLower() { return this.razaoSocial.toLowerCase(); }
    getCnpj() { return this.#cnpj; }

    detalhe() {
        let texto = `Razão Social: ${this.razaoSocial}\n`;
        texto += `Nome Fantasia: ${this.nomeFantasia}\n`;
        texto += `Endereço: ${this.endereco.cidade} - ${this.endereco.estado}, ${this.endereco.rua}, Nº ${this.endereco.numero}\n`;
        texto += `----------------\n\n`;

        this.clientes.forEach(cliente => {
            texto += cliente.detalhe() + "\n";
        });

        return texto;
    }
}

const enderecoEmpresa = new Endereco("SP", "Campinas", "Av. das Indústrias", 1000);
const empresa = new Empresa("Tech Solutions LTDA", "TechSol", "55.123.456/0001-99", enderecoEmpresa);

empresa.telefones.add(new Telefone("19", "40028922"));
empresa.telefones.add(new Telefone("19", "988765432"));


const cliente1 = new Cliente("Mariana Silva", "123.456.789-00", new Endereco("SP", "Campinas", "Rua do Café", 150));
cliente1.telefones.add(new Telefone("19", "999112233"));

const cliente2 = new Cliente("Ricardo Gomes", "987.654.321-11", new Endereco("RJ", "Niterói", "Av. Central", 500));
cliente2.telefones.add(new Telefone("21", "988887777"));

const cliente3 = new Cliente("Fernanda Costa", "456.789.123-22", new Endereco("MG", "Uberlândia", "Rua Minas Gerais", 75));
cliente3.telefones.add(new Telefone("34", "997755331"));

const cliente4 = new Cliente("Lucas Pereira", "852.741.963-33", new Endereco("RS", "Porto Alegre", "Rua da Liberdade", 321));
cliente4.telefones.add(new Telefone("51", "991234567"));

const cliente5 = new Cliente("Ana Beatriz", "159.753.486-44", new Endereco("BA", "Salvador", "Travessa Mar Azul", 22));
cliente5.telefones.add(new Telefone("71", "992223344"));


empresa.clientes.add(cliente1);
empresa.clientes.add(cliente2);
empresa.clientes.add(cliente3);
empresa.clientes.add(cliente4);
empresa.clientes.add(cliente5);

console.log(empresa.detalhe());
