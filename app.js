import sqlite3 from 'sqlite3';
import { sequelize } from './models.js';
import express from 'express';
import bodyParser from 'body-parser';
import { rotasProduto } from './routs/produtos.js';
import { rotasPedido } from './routs/pedidos.js';

const app = express();
app.use(bodyParser.json());
app.use(rotasProduto);
app.use(rotasPedido);

// fs.writeFile('./mensagem.txt', 'olá, tenho um amigo q tem um amigo!', 'utf-8', (erro) =>{
//     if(erro) {
//         console.log('falha ao escrever o arquivo', erro);
//         return;
//     }
//     console.log('Arquivo foi criado com sucesso');
// });

// fs.readFile('./mensagem.txt', 'utf-8', (erro, conteudo) => {
//    if(erro) {
//         console.log('falha na leitura o arquivo', erro);
//         return; //para q a função n continue em exec

//     }
//     console.log(`Conteudo: ${conteudo}`)
//     iniciaserver(conteudo); 

// }); 

async function iniciaApp() {

    await sequelize.sync();
    //await sequelize.sync({ force: true });
    // await criaProdutos([{nome: 'AÇAI TRADICIONAL', preco: '10.50'}, 
    //     {nome: 'AÇAI DE COPO', preco: '7.50'}, 
    //     {nome: 'AÇAI DA BRISINHA', preco: '9.50'}]);
    // await criaProduto({nome: 'AÇAI turbo', preco: '10.50'});
    // await atualizaProdutoPorId( 2,{preco: 5.50})//nome: 'AÇAI DE COPin',
    // //await leProdutoPorId(2)
    // await deletaProdutoPorId(1)
    //await criaPedido({valor_total: 20.00, produtos: [{id:2, quantidade: 1},{id:4, quantidade: 2}]});
    //await lePedidos();

    const db = new sqlite3.Database('./tic.db', (erro) => {
        if (erro) {
            console.log('Falha ao inicializar o banco de dados')
            return;
        }
        console.log('Banco de dados Inicializado!');
    });

    //const servidor = http.createServer(app);
    // const servidor = http.createServer((req, res) =>{
    //     rotas(req, res, {conteudo});// entre {} vira um objeto
    // });

    const porta = 3001;

    app.listen(porta);
    // servidor.listen(porta, host, () => {
    //     console.log(`Server está rodando em http://${host}:${porta}/`);
    // });
}
iniciaApp();

//exemploTradicional();//funciona antes de ser declarada
function exemploTradicional() {
    console.log("Exemplo tradicional");
};

const exemploExpress = function () {
    console.log("Exemplo express");
};

const exemploarrow = () => {//função anonima, não tem this, não tem arguments, não tem super, não tem new.target
    console.log("Exemplo arrow");
}