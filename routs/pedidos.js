import express from 'express';
import { criaPedido, lePedidos, lePedidosPorId } from './../models.js';


export const rotasPedido = express.Router();


rotasPedido.post('/pedidos', async (req, res, next) => {
    const pedido = req.body;

    if (!pedido?.pedido || !pedido.pedido.length) {
        const resposta = {
            erro: {
                mensagem: `O atributo 'pedido' não foi encontrado ou está vazio, porém é obrigatório`
            }
        };
        return res.send(resposta);
    }

    if (!pedido?.valorTotal || pedido.valorTotal <= 0) {
        const resposta = {
            erro: {
                mensagem: `O atributo 'valorTotal' não foi encontrado ou menor igual zero, porém é obrigatório`
            }
        };
        return res.send(resposta);
    }
    try {
        const resposta = await criaPedido(pedido);
        return res.status(201).send(resposta);
    } catch (erro) {
        console.log('Falha ao criar o pedido', erro);
        const resposta = {
            erro: {
                mensagem: 'Falhe ao criar pedido'
            }
        };
        return res.status(500).send(resposta);
    }
});

// rotasPedido.patch('/pedidos/:id', async (req, res, next) => {
//     const pedido = req.body;

//     res.statusCode = 400;
//     if (!pedido?.nome && !pedido.preco) {
//         const resposta = {
//             erro: {
//                 mensagem: `Nenhum atributo foi encontrado, pelo menos um é obrigatório pra atualização do pedido`
//             }

//         };
//         res.send(resposta);

//         return;
//     }
//     const id = req.params.id;
//     try {
//         const resposta = await atualizaPedidoPorId(id, pedido);
//         res.statusCode = 200;

//         if (!resposta) {
//             res.statusCode = 404;
//         }
//         res.send(resposta);

//         return;
//     }
//     catch (erro) {
//         console.log('falha ao atualizar o pedido', erro);

//         res.statusCode = 500;

//         const resposta = {
//             erro: {
//                 mensagem: `Falha ao atualizar o pedido ${id}`
//             }
//         };
//         res.send(resposta);
//         return;
//     }
// });

// rotasPedido.delete('/pedidos/:id', async (req, res, next) => {
//     const id = req.params.id;
//     try {
//         const resposta = await deletaPedidoPorId(id);
//         res.statusCode = 204;
//         if (!resposta) {
//             res.statusCode = 404;
//         }
//         res.send();

//         return;
//     }
//     catch (erro) {
//         console.log('falha ao REMOVER o pedido', erro);

//         res.statusCode = 500;

//         const resposta = {
//             erro: {
//                 mensagem: `Falha ao REMOVER o pedido ${id}`
//             }
//         };

//         res.send(resposta);
//         return;
//     }
// });

rotasPedido.get('/pedidos/:id', async (req, res, next) => {
    const id = req.params.id;
    try {
        const resposta = await lePedidoPorId(id);
        res.statusCode = 200;

        if (!res.resposta) {
            res.statusCode = 404;
        }

        return res.send(resposta);
    }
    catch (erro) {
        console.log('falha ao BUSCAR o pedido', erro);

        res.statusCode = 500;

        const resposta = {
            erro: {
                mensagem: `Falha ao BUSCAR o pedido ${id}`
            }
        };

        return res.send(resposta);
    }
});

rotasPedido.get('/pedidos', async (req, res, next) => {
    try {
        const resposta = await lePedido();
        res.statusCode = 200;

        return res.send(resposta);
    }
    catch (erro) {
        console.log('falha ao BUSCAR o pedidos', erro);

        res.statusCode = 500;

        const resposta = {
            erro: {
                mensagem: `Falha ao BUSCAR o pedidos`
            }
        };

        return res.send(resposta);
    }
});

