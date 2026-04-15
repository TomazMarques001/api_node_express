import express from 'express';
import {
    sequelize, criaProduto, criaProdutos, leProdutos, leProdutoPorId,
    atualizaProdutoPorId, deletaProdutoPorId
} from './../models.js';

export const rotasProduto = express.Router();


rotasProduto.post('/produtos', async (req, res, next) => {
    const produto = req.body;

    res.statusCode = 400;
    if (!produto?.nome) {
        const resposta = {
            erro: {
                mensagem: `O atributo 'nome' não foi encontrado, porém é obrigatório pra criação do produto`
            }

        };
        return res.send(resposta);

    }

    if (!produto?.preco) {
        const resposta = {
            erro: {
                mensagem: `O atributo 'preco' não foi encontrado, porém é obrigatório pra criação do produto`
            }

        };
        return res.send(resposta);

    }
    try {//rota de criar prod
        const resp = await criaProduto(produto);
        res.statusCode = 201

        return res.end(JSON.stringify(resp));

    }
    catch (erro) {
        console.log('falha ao criar o produto', erro);

        res.statusCode = 500;

        const resposta = {
            erro: {
                mensagem: `Falha ao criar o produto ${produto.nome}`
            }
        };
        return res.send(resposta);

    }


});
//placeholder=/:id /produtos/n
rotasProduto.patch('/produtos/:id', async (req, res, next) => {
    const produto = req.body;

    res.statusCode = 400;
    if (!produto?.nome && !produto.preco) {
        const resposta = {
            erro: {
                mensagem: `Nenhum atributo foi encontrado, pelo menos um é obrigatório pra atualização do produto`
            }

        };
        return res.send(resposta);

    }
    const id = req.params.id;
    try {
        const resposta = await atualizaProdutoPorId(id, produto);
        res.statusCode = 200;

        if (!resposta) {
            res.statusCode = 404;
        }
        return res.send(resposta);

    }
    catch (erro) {
        console.log('falha ao atualizar o produto', erro);

        res.statusCode = 500;

        const resposta = {
            erro: {
                mensagem: `Falha ao atualizar o produto ${id}`
            }
        };
        return res.send(resposta);
    }
});

rotasProduto.delete('/produtos/:id', async (req, res, next) => {
    const id = req.params.id;
    try {
        const resposta = await deletaProdutoPorId(id);
        res.statusCode = 204;
        if (!resposta) {
            res.statusCode = 404;
        }
        return res.send();
    }
    catch (erro) {
        console.log('falha ao REMOVER o produto', erro);

        res.statusCode = 500;

        const resposta = {
            erro: {
                mensagem: `Falha ao REMOVER o produto ${id}`
            }
        };

        return res.send(resposta);

    }
});

rotasProduto.get('/produtos/:id', async (req, res, next) => {
    const id = req.params.id;
    try {
        const resposta = await leProdutoPorId(id);
        res.statusCode = 200;

        if (!resposta) {
            res.statusCode = 404;
        }

        return res.send(resposta);

    }
    catch (erro) {
        console.log('falha ao BUSCAR o produto', erro);

        res.statusCode = 500;

        const resposta = {
            erro: {
                mensagem: `Falha ao BUSCAR o produto ${id}`
            }
        };

        return res.send(resposta);

    }
});

rotasProduto.get('/produtos', async (req, res, next) => {
    try {
        const resposta = await leProdutos();
        res.statusCode = 200;

        return res.send(resposta);
    }
    catch (erro) {
        console.log('falha ao BUSCAR o produtos', erro);

        res.statusCode = 500;

        const resposta = {
            erro: {
                mensagem: `Falha ao BUSCAR o produtos`
            }
        };

        return res.send(resposta);

    }

});
