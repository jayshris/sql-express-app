
const db = require('../config/database');

// 1. INSERT USER
exports.createUser = (req, res) => {

    const { name, email } = req.body;

    if (!name || !email) {
        return res.status(400).json({
            message: 'Name and email are required'
        });
    }

    const sql = 'INSERT INTO users (name, email) VALUES (?, ?)';

    db.execute(sql, [name, email], (err, result) => {

        if (err) {
            console.error('Insert error:', err.message);

            if (err.code === 'ER_DUP_ENTRY') {
                return res.status(409).json({
                    message: 'Email already exists'
                });
            }

            return res.status(500).json({
                message: 'Database error'
            });
        }

        console.log('User inserted:', result.insertId);

        res.status(201).json({
            message: 'User created successfully',
            userId: result.insertId
        });
    });
};


// 2. UPDATE USER
exports.updateUser = (req, res) => {

    const { id } = req.params;
    const { name, email } = req.body;

    if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
        return res.status(400).json({
            message: 'Invalid user ID'
        });
    }

    if (!name || !email) {
        return res.status(400).json({
            message: 'Name and email are required'
        });
    }

    const sql = `
        UPDATE users
        SET name = ?, email = ?
        WHERE id = ?
    `;

    db.execute(sql, [name, email, id], (err, result) => {

        if (err) {
            console.error('Update error:', err.message);

            if (err.code === 'ER_DUP_ENTRY') {
                return res.status(409).json({
                    message: 'Email already exists'
                });
            }

            return res.status(500).json({
                message: 'Database error'
            });
        }

        if (result.affectedRows === 0) {
            console.log('User not found:', id);

            return res.status(404).json({
                message: 'User not found'
            });
        }

        console.log('User updated:', id);

        res.status(200).json({
            message: 'User updated successfully'
        });
    });
};


// 3. DELETE USER
exports.deleteUser = (req, res) => {

    const { id } = req.params;

    if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
        return res.status(400).json({
            message: 'Invalid user ID'
        });
    }

    const sql = 'DELETE FROM users WHERE id = ?';

    db.execute(sql, [id], (err, result) => {

        if (err) {
            console.error('Delete error:', err.message);

            return res.status(500).json({
                message: 'Database error'
            });
        }

        if (result.affectedRows === 0) {
            console.log('User not found:', id);

            return res.status(404).json({
                message: 'User not found'
            });
        }

        console.log('User deleted:', id);

        res.status(200).json({
            message: 'User deleted successfully'
        });
    });
};
