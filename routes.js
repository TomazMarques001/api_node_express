import fs from 'fs';
import {
  sequelize, criaProduto, criaProdutos, leProdutos, leProdutoPorId,
  atualizaProdutoPorId, deletaProdutoPorId
} from './models.js';
export default async function rotas(req, res, dado) {
  //ultilizando json como resp podemos definir att especificos 
  res.setHeader('Content-Type', 'appliction/json', 'utf-8');

  if (req.method == 'GET' && req.url === '/') {//rota padrão
    const { conteudo } = dado; //extrai o conteudo para acessa-lo

    res.statusCode = 200;//status de conexão

    const resposta = {
      mensagem: conteudo
    };

    res.end(JSON.stringify(resposta));//metodo .end não suporta objetos estruturado
    return;
  }

  if (req.method === 'POST' && req.url === '/produtos') {//metodo put para mudar o conteudo do produto
    const corpo = [];//um array pra recebr o novo conteudo

    req.on('data', (parte) => {//define em data o conteudo novo a ser colocado no produto
      corpo.push(parte);
    });

    req.on('end', async () => {//cabou oq tem q inserir no produto, conferir se ta tudo certo
      const produto = JSON.parse(corpo);

      res.statusCode = 400;
      if (!produto?.nome) {
        const resposta = {
          erro: {
            mensagem: `O atributo 'nome' não foi encontrado, porém é obrigatório pra criação do produto`
          }

        };
        res.end(JSON.stringify(resposta));

        return;
      }

      if (!produto?.preco) {
        const resposta = {
          erro: {
            mensagem: `O atributo 'preco' não foi encontrado, porém é obrigatório pra criação do produto`
          }

        };
        res.end(JSON.stringify(resposta));

        return;
      }
      try {//rota de criar prod
        const resp = await criaProduto(produto);
        res.statusCode = 201

        res.end(JSON.stringify(resp));

        return;
      }
      catch (erro) {
        console.log('falha ao criar o produto', erro);

        res.statusCode = 500;

        const resposta = {
          erro: {
            mensagem: `Falha ao criar o produto ${produto.nome}`
          }
        };
        res.end(JSON.stringify(resposta));
        return;
      }
      //   fs.writeFile(`${produto.nome}.txt`, produto?.conteudo ?? '', 'utf-8', (erro) => {
      //     // if (erro) {
      //     //     console.log('falha ao criar o produto', erro);

      //     // res.statusCode = 500;

      //     // const resposta = {
      //     //   erro: {
      //     //     mensagem: `Falha ao criar o produto ${produto.nome}`
      //     //   }
      //     // };
      //     // res.end(JSON.stringify(resposta));
      //     // return;
      //     // }
      //     // res.statusCode = 201

      //     // const resposta = {
      //     //   mensagem: `produto ${produto.nome} criado com sucesso`
      //     // };
      //     // res.end(JSON.stringify(resposta));

      //     // return;
      //   })

    });

    req.on('error', (erro) => {
      console.log('Falha ao processar a requisição', erro);

      res.statusCode = 400;

      const resposta = {
        erro: {
          mensagem: 'Falha ao processar a requisição'

        }
      };
      res.end(JSON.stringify(resposta));

      return;
    });
    return;
  }
  //isNaN() verifica se é numero 
  if (req.method === 'PATCH' && req.url.split('/')[1] === `produtos` && !isNaN(req.url.split('/')[2])) {//metodo put para mudar o conteudo do produto     //route:/produtos/1234
    const corpo = [];//um array pra recebr o novo conteudo

    req.on('data', (parte) => {//define em data o conteudo novo a ser colocado no produto
      corpo.push(parte);

    });

    req.on('end', async () => {//cabou oq tem q inserir no produto, conferir se ta tudo certo
      const produto = JSON.parse(corpo);

      res.statusCode = 400;
      if (!produto?.nome && !produto.preco) {
        const resposta = {
          erro: {
            mensagem: `Nenhum atributo foi encontrado, pelo menos um é obrigatório pra atualização do produto`
          }

        };
        res.end(JSON.stringify(resposta));

        return;
      }
      const id = req.url.split('/')[2];
      try {
        const resposta = await atualizaProdutoPorId(id, produto);
        res.statusCode = 200;

        if (!resposta) {
          res.statusCode = 404;
        }
        res.end(JSON.stringify(resposta));

        return;
      }
      catch (erro) {
        console.log('falha ao atualizar o produto', erro);

        res.statusCode = 500;

        const resposta = {
          erro: {
            mensagem: `Falha ao atualizar o produto ${produto.nome}`
          }
        };
        res.end(JSON.stringify(resposta));
        return;
      }

      // fs.access(`${produto.nome}.txt`, fs.constants.W_OK, (erro) => {
      //   if (erro) {
      //     console.log('Falha ao acessar o produto', erro);

      //     res.statusCode = erro.code === 'ENOENT' ? 404 : 403;
      //     const resposta = {
      //       erro:
      //       {
      //         mensagem: `falha ao acessar o produto ${produto.nome}`
      //       }
      //     };
      //     res.end(JSON.stringify(resposta));

      //     return;
      //   }
      //   // fs.appendFile(`${produto.nome}.txt`, `\n${produto.conteudo}`, 'utf-8', (erro) => {
      //   //   if (erro) {
      //   //     // console.log('falha ao atualizar o produto', erro);

      //   //     // res.statusCode = 500;

      //   //     // const resposta = {
      //   //     //   erro: {
      //   //     //     mensagem: `Falha ao atualizar o produto ${produto.nome}`
      //   //     //   }
      //   //     // };
      //   //     // res.end(JSON.stringify(resposta));
      //   //     // return;
      //   //   }
      //   //   // res.statusCode = 200

      //   //   // const resposta = {
      //   //   //   mensagem: `Produto ${produto.nome} atualizado com sucesso`
      //   //   // };
      //   //   // res.end(JSON.stringify(resposta));

      //   //   // return;
      //   // })
      // });

    });

    req.on('error', (erro) => {
      console.log('Falha ao processar a requisição', erro);

      res.statusCode = 400;

      const resposta = {
        erro: {
          mensagem: 'Falha ao processar a requisição'

        }
      };
      res.end(JSON.stringify(resposta));

      return;
    });
    return;
  }

  // if (req.method === 'DELETE' && req.url === '/produtos') {
  //   const corpo = [];

  //   req.on('data', (parte) => {//NA ROTA DE DELETE SERVE COMO INDEXADOR, MAS N EH USUAL
  //     corpo.push(parte);

  //   });

  //   req.on('end', () => {//cabou oq tem q inserir no produto, conferir se ta tudo certo
  //     const produto = JSON.parse(corpo);

  //     res.statusCode = 400;
  //     if (!produto?.nome) {
  //       const resposta = {
  //         erro: {
  //           mensagem: `O atributo 'nome' não foi encontrado, porém é obrigatório pra REMOÇAO do produto`
  //         }

  //       };
  //       res.end(JSON.stringify(resposta));

  //       return;
  //     }

  //     fs.access(`${produto.nome}.txt`, fs.constants.W_OK, (erro) => {
  //       if (erro) {
  //         console.log('Falha ao acessar o produto', erro);

  //         res.statusCode = erro.code === 'ENOENT' ? 404 : 403;
  //         const resposta = {
  //           erro:
  //           {
  //             mensagem: `falha ao acessar o produto ${produto.nome}`
  //           }
  //         };
  //         res.end(JSON.stringify(resposta));

  //         return;
  //       }
  //       fs.rm(`${produto.nome}.txt`, (erro) => {
  //         if (erro) {
  //           console.log('falha ao REMOVER o produto', erro);

  //           res.statusCode = 500;

  //           const resposta = {
  //             erro: {
  //               mensagem: `Falha ao REMOVER o produto ${produto.nome}`
  //             }
  //           };
  //           res.end(JSON.stringify(resposta));
  //           return;
  //         }
  //         res.statusCode = 200

  //         const resposta = {
  //           mensagem: `Produto ${produto.nome} removido com sucesso`
  //         };
  //         res.end(JSON.stringify(resposta));

  //         return;
  //       })
  //     });

  //   });

  //   req.on('error', (erro) => {
  //     console.log('Falha ao processar a requisição', erro);

  //     res.statusCode = 400;

  //     const resposta = {
  //       erro: {
  //         mensagem: 'Falha ao processar a requisição'

  //       }
  //     };
  //     res.end(JSON.stringify(resposta));

  //     return;
  //   });
  //   return;
  // }

  if (req.method === 'DELETE' && req.url.split('/')[1] === `produtos` && !isNaN(req.url.split('/')[2])) {
    const id = req.url.split('/')[2];
    try {
      const resposta = await deletaProdutoPorId(id);
      res.statusCode = 204; 
      if (!resposta) {
        res.statusCode = 404;
      }
      res.end();

      return;
    }
    catch (erro) {
      console.log('falha ao REMOVER o produto', erro);

      res.statusCode = 500;

      const resposta = {
        erro: {
          mensagem: `Falha ao REMOVER o produto ${id}`
        }
      };

      res.end(JSON.stringify(resposta));
      return;
    }

  }

  if (req.method === 'GET' && req.url.split('/')[1] === `produtos` && !isNaN(req.url.split('/')[2])) {
    const id = req.url.split('/')[2];
    try {
      const resposta = await leProdutoPorId(id);
      res.statusCode = 200;
      
      if(!res.resposta){
        res.statusCode =404;
      }

      res.end(JSON.stringify(resposta));

      return;
    }
    catch (erro) {
      console.log('falha ao BUSCAR o produto', erro);

      res.statusCode = 500;

      const resposta = {
        erro: {
          mensagem: `Falha ao BUSCAR o produto ${id}`
        }
      };

      res.end(JSON.stringify(resposta));
      return;
    }

  }

  if (req.method === 'GET' && req.url.split('/')[1] === `produtos`) {
    try {
      const resposta = await leProdutos();
      res.statusCode = 200;

      res.end(JSON.stringify(resposta));

      return;
    }
    catch (erro) {
      console.log('falha ao BUSCAR o produtos', erro);

      res.statusCode = 500;

      const resposta = {
        erro: {
          mensagem: `Falha ao BUSCAR o produtos`
        }
      };

      res.end(JSON.stringify(resposta));
      return;
    }
    return;
  }
  res.statusCode = 404;
  const resposta = {
    erro: {
      mensagem: 'Tu ta chapano!',
      url: req.url
    }

  };
  res.end(JSON.stringify(resposta));
  return;
}