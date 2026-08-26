import bd from '../bd.js';

export const listarLivros = (req, res) => {
  bd.query('SELECT * FROM livro', (erro, resultado) => {
    if (erro) {
      return res.status(500).json({
        msg_erro: erro.message
      });
    }

    res.json(resultado);
  });
};

export const buscarLivroPorId = (req, res) => {
  const { id } = req.params;

  const query = `
    SELECT id, titulo, autor, preco, estoque
    FROM livro
    WHERE id = ?
  `;

  bd.query(query, [id], (erro, resultado) => {
    if (erro) {
      return res.status(500).json({
        msg_erro: erro.message
      });
    }

    if (resultado.length === 0) {
      return res.status(404).json({
        msg_erro: `Nenhum livro encontrado com ID ${id}.`
      });
    }

    res.json(resultado[0]);
  });
};

export const cadastrarLivro = (req, res) => {
  const {
    titulo,
    autor,
    preco,
    estoque
  } = req.body;

  if (!titulo || !autor || preco === undefined || estoque === undefined) {
    return res.status(400).json({
      msg_erro: 'Todos os campos são obrigatórios!'
    });
  }

  const query = `
    INSERT INTO livro
    (titulo, autor, preco, estoque)
    VALUES (?, ?, ?, ?)
  `;

  bd.query(
    query,
    [titulo, autor, preco, estoque],
    (erro, resultado) => {
      if (erro) {
        return res.status(500).json({
          msg_erro: erro.message
        });
      }

      res.status(201).json({
        id: resultado.insertId,
        titulo,
        autor,
        preco,
        estoque
      });
    }
  );
};

export const atualizarLivro = (req, res) => {
  const { id } = req.params;

  const {
    titulo,
    autor,
    preco,
    estoque
  } = req.body;

  if (!titulo || !autor || preco === undefined || estoque === undefined) {
    return res.status(400).json({
      msg_erro: 'Todos os campos são obrigatórios!'
    });
  }

  const query = `
    UPDATE livro
    SET titulo = ?,
        autor = ?,
        preco = ?,
        estoque = ?
    WHERE id = ?
  `;

  bd.query(
    query,
    [titulo, autor, preco, estoque, id],
    (erro, resultado) => {
      if (erro) {
        return res.status(500).json({
          msg_erro: erro.message
        });
      }

      if (resultado.affectedRows === 0) {
        return res.status(404).json({
          msg_erro: `Nenhum livro encontrado com ID ${id}.`
        });
      }

      res.json({
        mensagem: 'Livro atualizado com sucesso.'
      });
    }
  );
};

export const removerLivro = (req, res) => {
  const { id } = req.params;

  const query = 'DELETE FROM livro WHERE id = ?';

  bd.query(query, [id], (erro, resultado) => {
    if (erro) {
      return res.status(500).json({
        msg_erro: erro.message
      });
    }

    if (resultado.affectedRows === 0) {
      return res.status(404).json({
        msg_erro: `Nenhum livro encontrado com ID ${id}.`
      });
    }

    res.json({
      mensagem: 'Livro removido com sucesso.'
    });
  });
};
