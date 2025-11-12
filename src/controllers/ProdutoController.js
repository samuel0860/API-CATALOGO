
import Produto from '../models/Produto.js';

export default class ProdutoController {
  constructor() {
    this.produtos = [];
    this.proximoId = 1;
  }

  listarTodos(req, res) {
    return res.status(200).json(this.produtos);
  }

  buscarPorId(req, res) {
    const id = Number(req.params.id);
    const produto = this.produtos.find(p => p.id === id);
    if (!produto) {
      return res.status(404).json({ message: 'Produto não encontrado' });
    }
    return res.status(200).json(produto);
  }

  criar(req, res) {
    const { nome, categoria, preco } = req.body;
    if (!nome || !categoria || preco === undefined) {
      return res.status(400).json({ message: 'Campos obrigatórios ausentes' });
    }
    const produto = new Produto(this.proximoId++, nome, categoria, preco);
    this.produtos.push(produto);
    return res.status(201).json(produto);
  }

  atualizar(req, res) {
    const id = Number(req.params.id);
    const produto = this.produtos.find(p => p.id === id);
    if (!produto) {
      return res.status(404).json({ message: 'Produto não encontrado' });
    }
    const { nome, categoria, preco } = req.body;
    if (nome !== undefined) produto.nome = nome;
    if (categoria !== undefined) produto.categoria = categoria;
    if (preco !== undefined) produto.preco = preco;
    return res.status(200).json(produto);
  }

  deletar(req, res) {
    const id = Number(req.params.id);
    const index = this.produtos.findIndex(p => p.id === id);
    if (index === -1) {
      return res.status(404).json({ message: 'Produto não encontrado' });
    }
    this.produtos.splice(index, 1);
    return res.status(204).send();
  }
}
