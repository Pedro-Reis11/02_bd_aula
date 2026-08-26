import bd from "../bd.js";

export const listarPedidos = (req,res) => {
    bd.query('SELECT * FROM pedido', (erro,resultado)=>{
        if(erro) {
            return res.status(500).json({
                msg_erro: erro.message
            });
        }

        res.json(resultado);
    })
};

export const buscarPedidoPorId = (req,res)=>{
    const {id} = req.params;

    const query = `SELECT id, id_cliente, id_livro, data_pedido, quantidade
    FROM pedido 
    WHERE id = ?
    `;

    bd.query(query,[id], (erro,resultado)=>{
       if(erro) {
            return res.status(500).json({
                msg_erro: erro.message
            });
        }

        if(resultado.length === 0){
            return res.status(404).json({
                msg_erro: `Ǹenhum pedido encontrado com id ${id}`
            });
        }

        res.json(resultado[0]); 
    });
};

export const cadastrarPedido = (req,res)=>{
    const {
        id_cliente,
        id_livro,
        data_pedido,
        quantidade
    } = req.body;

    if(!id_cliente||!id_livro||!data_pedido||!quantidade){
        return res.status(400).json({
            msg_erro: 'Todos os campos são obrigatórios!'
        });
    }

    const query = `
    INSERT INTO pedido
    (id_cliente,id_livro,data_pedido,quantidade)
    VALUES(?,?,?,?)
    `;

    bd.query(query,[id_cliente,id_livro,data_pedido,quantidade],(erro,resultado)=>{
       if (erro) {
        return res.status(500).json({
          msg_erro: erro.message
        });
    }
    
    res.status(201).json({
        id: resultado.insertId,
        id_cliente,
        id_livro,
        data_pedido,
        quantidade
    });
    });
};

export const atualizarPedido = (req,res)=>{
    const {id} = req.params;

    const{
        id_cliente,
        id_livro,
        data_pedido,
        quantidade
    } = req.body;

    if(!id_cliente || !id_livro || !data_pedido || !quantidade){
        return res.status(400).json({
            msg_erro: 'Todos os campos são obrigatórios!'
        });
    }

    const query = `
    UPDATE pedido
    SET id_cliente = ?,
        id_livro = ?,
        data_pedido = ?,
        quantidade = ?
    WHERE id = ?
    `;

    bd.query(query,[id_cliente,id_livro,data_pedido,quantidade,id],(erro,resultado)=>{
        if (erro) {
        return res.status(500).json({
          msg_erro: erro.message
        });
    }

    if(resultado.affectedRows === 0){
        return res.status(404).json({
            msg_erro: `Nenhum pedido encontrado com o ID ${id}`
        });
    }

    res.json({
        mensagem: 'Pedido atualizado com sucesso'
    });
    });
};

export const removerPedido = (req,res)=>{
    const {id} = req.params;

    const query = 'DELETE FROM pedido WHERE id = ?';

    bd.query(query,[id],(erro,resultado)=>{
      if (erro) {
        return res.status(500).json({
          msg_erro: erro.message
        });
    }

    if(resultado.affectedRows === 0){
        return res.status(404).json({
            msg_erro: `Nenhum pedido encontrado com o ID ${id}`
        });
    }

    res.json({
        mensagem: 'Pedido removido com sucesso'
    });  
    });
};
