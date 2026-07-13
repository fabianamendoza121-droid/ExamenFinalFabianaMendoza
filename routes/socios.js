const express = require('express');
const router = express.Router();
const pool = require('../config/db');

// GET /api/socios?q=texto  -> listar (con búsqueda opcional)
router.get('/', async (req, res) => {
    try {
        const q = (req.query.q || '').trim();
        let rows;
        if (q) {
            const like = `%${q}%`;
            [rows] = await pool.query(
                'SELECT * FROM socios WHERE nom_socio LIKE ? OR ape_socio LIKE ? ORDER BY ape_socio, nom_socio',
                [like, like]
            );
        } else {
            [rows] = await pool.query('SELECT * FROM socios ORDER BY ape_socio, nom_socio');
        }
        res.json(rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Error al listar socios' });
    }
});

// GET /api/socios/:id -> obtener uno
router.get('/:id', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM socios WHERE cod_socio = ?', [req.params.id]);
        if (rows.length === 0) return res.status(404).json({ error: 'Socio no encontrado' });
        res.json(rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Error al obtener el socio' });
    }
});

// POST /api/socios -> crear (alta)
router.post('/', async (req, res) => {
    try {
        const { nom_socio, ape_socio, dir_socio, tel_socio, f_ing_socio } = req.body;

        if (!nom_socio || !ape_socio || !f_ing_socio) {
            return res.status(400).json({ error: 'Nombre, apellido y fecha de ingreso son obligatorios.' });
        }

        const [result] = await pool.query(
            'INSERT INTO socios (nom_socio, ape_socio, dir_socio, tel_socio, f_ing_socio) VALUES (?, ?, ?, ?, ?)',
            [nom_socio, ape_socio, dir_socio || null, tel_socio || null, f_ing_socio]
        );
        res.status(201).json({ cod_socio: result.insertId });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Error al crear el socio' });
    }
});

// PUT /api/socios/:id -> modificar
router.put('/:id', async (req, res) => {
    try {
        const { nom_socio, ape_socio, dir_socio, tel_socio, f_ing_socio } = req.body;

        if (!nom_socio || !ape_socio || !f_ing_socio) {
            return res.status(400).json({ error: 'Nombre, apellido y fecha de ingreso son obligatorios.' });
        }

        await pool.query(
            'UPDATE socios SET nom_socio=?, ape_socio=?, dir_socio=?, tel_socio=?, f_ing_socio=? WHERE cod_socio=?',
            [nom_socio, ape_socio, dir_socio || null, tel_socio || null, f_ing_socio, req.params.id]
        );
        res.json({ ok: true });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Error al actualizar el socio' });
    }
});

// DELETE /api/socios/:id -> baja
router.delete('/:id', async (req, res) => {
    try {
        await pool.query('DELETE FROM socios WHERE cod_socio = ?', [req.params.id]);
        res.json({ ok: true });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Error al eliminar el socio' });
    }
});

module.exports = router;
