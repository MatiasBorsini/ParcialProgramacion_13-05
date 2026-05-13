const path = require('path');
const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();
app.use(cors());
app.use(express.json()); 


app.get('/productos', (req, res) => {
  db.query('SELECT * FROM componentes', (err, resultados) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(resultados);
  });
});


app.get('/productos/:id', (req, res) => {
  const { id } = req.params;
  db.query('SELECT * FROM componentes WHERE id = ?', [id], (err, r) => {
    if (err) return res.status(500).json({ error: err.message });
    if (r.length === 0) return res.status(404).json({ error: 'No encontrado' });
    res.json(r[0]);
  });
});


app.post('/productos', (req, res) => {
  const { nombre, categoria, precio, stock, descripcion } = req.body;
  const sql = 'INSERT INTO componentes (nombre, categoria, precio, stock, descripcion) VALUES (?, ?, ?, ?, ?)';
  
  db.query(sql, [nombre, categoria, precio, stock, descripcion], (err, r) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ id: r.insertId, nombre, categoria, precio, stock, descripcion });
  });
});


app.delete('/productos/:id', (req, res) => {
  const { id } = req.params;
  db.query('DELETE FROM componentes WHERE id = ?', [id], (err, r) => {
    if (err) return res.status(500).json({ error: err.message });
    if (r.affectedRows === 0) return res.status(404).json({ error: 'No encontrado' });
    res.json({ mensaje: 'Eliminado correctamente' });
  });
});

app.put('/productos/:id', (req, res) => {
  const { id } = req.params;
  const { nombre, categoria, precio, stock, descripcion } = req.body;
  const sql = 'UPDATE componentes SET nombre=?, categoria=?, precio=?, stock=?, descripcion=? WHERE id=?';
  
  db.query(sql, [nombre, categoria, precio, stock, descripcion, id], (err, r) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ mensaje: 'Componente actualizado con éxito' });
  });
});


app.use(express.static(path.join(__dirname)));

app.listen(3000, () => console.log('Servidor corriendo en http://localhost:3000'));