const express = require('express');
const bodyParser = require('body-parser');
const mysql = require('mysql2');

const app = express();
const cors = require('cors');

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Configuração do banco de dados MySQL
const db = mysql.createConnection({
  host: 'localhost',    
  user: 'root',         
  password: 'Senha123!', 
  database: 'kanban'    
});

db.connect(err => {
  if (err) {
    console.error('Erro ao conectar ao banco de dados:', err);
    process.exit(1);
  }
  console.log('Conectado ao banco de dados MySQL!');
});

app.get('/', (req, res) => {
  res.send('Servidor Express rodando!');
});

app.listen(3000, () => {
  console.log('Servidor rodando na porta 3000');
});

// Rota para buscar todas as tarefas de um status específico
app.get('/tasks', (req, res) => {
    const { status } = req.query;
  
    if (!status) {
      return res.status(400).json({ error: 'Status é obrigatório' });
    }
  
    const query = 'SELECT * FROM tasks WHERE status = ?';
    db.query(query, [status], (err, results) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ error: 'Erro ao buscar tarefas' });
      }
      res.json(results);
    });
  });
  
  // Rota para adicionar uma nova tarefa
  app.post('/tasks', (req, res) => {
    const { title, description, status } = req.body;
  
    if (!title || !status) {
      return res.status(400).json({ error: 'Título e status são obrigatórios' });
    }
  
    const query = 'INSERT INTO tasks (title, description, status) VALUES (?, ?, ?)';
    db.query(query, [title, description, status], (err, results) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ error: 'Erro ao adicionar tarefa' });
      }
      res.status(201).json({ id: results.insertId, title, description, status });
    });
  });
  
  // Rota para atualizar o status ou dados de uma tarefa
  app.put('/tasks/:id', (req, res) => {
    const { id } = req.params;
    const { title, description, status } = req.body;
  
    const query = 'UPDATE tasks SET title = ?, description = ?, status = ? WHERE id = ?';
    db.query(query, [title, description, status, id], (err, results) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ error: 'Erro ao atualizar tarefa' });
      }
      res.json({ id, title, description, status });
    });
  });
  
  // Rota para excluir uma tarefa
  app.delete('/tasks/:id', (req, res) => {
    const { id } = req.params;
  
    const query = 'DELETE FROM tasks WHERE id = ?';
    db.query(query, [id], (err, results) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ error: 'Erro ao excluir tarefa' });
      }
      res.status(204).send();
    });
  });
  