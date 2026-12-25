const express = require('express');

const router = express.Router();

const userController = require('../controllers/userController');

// Insert user
router.post('/', userController.createUser);

// Update user
router.put('/:id', userController.updateUser);

// Delete user
router.delete('/:id', userController.deleteUser);

module.exports = router;