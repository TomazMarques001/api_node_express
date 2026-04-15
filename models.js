import { Sequelize } from 'sequelize';

export const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: './tic.db'

});

sequelize.authenticate();


export const Produto = sequelize.define('produto', {//params: 'nome da tabela', colunas
    id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    nome: {
        type: Sequelize.STRING,
        allowNull: false,
        unique: true
    },
    preco: {
        type: Sequelize.DOUBLE,
        allowNull: false
    } //defaulvalue, nick, validate

});

export async function criaProduto(produto) {
    try {
        const result = await Produto.create(
            produto
        );
        console.log(`O produto ${produto.nome} foi criado com sucesso!`);
        return result;
    } catch (erro) {
        console.log('Erro ao criar o produto', erro);
        throw erro;//retorna o erro pra função q foi chamada, no caso ou retorno result ou o throw
    }
}

export async function criaProdutos(produtos) {//fiz de teste ...produtos tamem funciona, chama rest

    try {
        console.log(produtos.length + '')
        for (const produto of produtos) {//sequencial melhor pra metodos async qnd dependencia da resposta
            await criaProduto(produto)
        }
        // Array.from(produtos).forEach( produto => {//tarefa sincrona, nao espera o await
        //    await criaProduto(produto);  // A função criaProdutos termina antes de todos os inserts acabarem, 
        // });//porque o forEach não é “awaitable” (ele não junta as Promises pra você).
        //await Promise.all(produtos.map(p => criaProduto(p)));//paralelo, manda as request tudo junta

    } catch (erro) {
        console.log('Erro ao criar o produto', erro)
    }
}

export async function leProdutos() {
    try {
        const resultado = await Produto.findAll();
        console.log(`Produto consultados com sucesso!`, resultado);
        return resultado;
    } catch (erro) {
        console.log('Erro ao ler o produto', erro);
        throw erro;
    }
}

export async function leProdutoPorId(id) {
    try {
        const resultado = await Produto.findByPk(id);
        console.log(`Produto consultado com sucesso!`, resultado);
        return resultado;
    } catch (erro) {
        console.log('Erro ao ler o produto', erro);
    }
}

export async function atualizaProdutoPorId(id, dadosProd) {
    try {                           //update n retorna as infos modificadas
        const resultado = await Produto.update(dadosProd, { where: { id: id } });
        //if(resultado ===  1 ){return await Produto.findByPk(id)}
        // const resultado = await Produto.findByPk(id);
        // if (resultado?.id) {
        //     for (const chave in dadosProd) { 
        //         if (chave in resultado) {
        //             resultado[chave] = dadosProd[chave];
        //         }
        //        resultado.save();
        //        console.log(`Produto atualizado com sucesso!`, resultado);

        //     }
        console.log(`Produto atualizado com sucesso!`, resultado);
        //return await Produto.findByPk(id);
        return await leProdutoPorId(id);
        // }
    } catch (erro) {
        console.log('Erro ao atualizar o produto', erro);
        throw erro;
    }
}
export async function deletaProdutoPorId(id, dadosProd) {
    try {
        const resultado = await Produto.destroy({ where: { id: id } });
        console.log(`Produto deletado com sucesso!`, resultado);
        return resultado;
    } catch (erro) {
        console.log('Erro ao deletar o produto', erro);
        throw erro;
    }
}

const Pedido = sequelize.define('pedido', {
    id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    valor_total: {
        type: Sequelize.DOUBLE,
        allowNull: false
    },
    estado: {
        type: Sequelize.STRING,
        allowNull: false

    }
});

const ProdutoPedido = sequelize.define(
    'produto_pedido', {
    id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    quantidade: {
        type: Sequelize.INTEGER,
        allowNull: false
    },
    preco: {
        type: Sequelize.DOUBLE,
        allowNull: false
    }
});

//a realação entre tables eh feita atraves(through)ProdutosPedido
Produto.belongsToMany(Pedido, { through: ProdutoPedido });

Pedido.belongsToMany(Produto, { through: ProdutoPedido });

export async function criaPedido(novoPedido) {
    try {
        const pedido = await Pedido.create({
            valor_total: novoPedido.valor_total,
            estado: 'ENCAMINHADO'
        });

        for (const prod of novoPedido.produtos) {
            const result = await Produto.findByPk(prod.id);
            if (result) {
                pedido.addProduto(result, { through: { quantidade: prod.quantidade, preco: result.preco } });
            }
        }
        console.log('pedido criado com suscesso!');
        return pedido;
    }
    catch (erro) {
        console.log('Faha ao criar pedido', erro);
        throw erro;
    }
}
export async function lePedidos() {
    try {
        const resultado = await Pedido.findAll();
        console.log('suscesso ao procurar pedidos!', resultado);
        return resultado;
    }
    catch (erro) {
        console.log('Falha ao consultar Pedidos', erro);

        throw erro;
    }

}

export async function lePedidosPorId(id) {
    try {
        const resultado = ProdutoPedido.findByPk(id);
        console.log('suscesso ao consultar pedido!', resultado);
        return resultado;
    }
    catch (erro) {
        console.log('Falha ao consultar Pedido', erro);

        throw erro;
    }

}