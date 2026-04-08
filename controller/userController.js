const User = require('../model/userModel');

module.exports = {
    getAll(req, res) {
        const users = User.getAll();
        res.status(200).json(users);
    },

    getById(req, res) {
        const user = User.getById(Number(req.params.id));
        res.status(200).json(user);
    },
    create(req, res) {
        const { email, password, name } = req.body;
        const user = User.create(email, password, name);
        res.status(201).json(user);
    },
    update(req, res) {
        const { email, password, name } = req.body;
        const user = User.update(
            Number(req.params.id),
            email,
            password,
            name    
        );
        res.status(200).json(user);
    },
    delete(req, res) {
        const user = User.delete(Number(req.params.id));
        res.status(204).json(user);
    }
}