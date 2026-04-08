let users = [];

class User {
    static getAll() {
        return users;
    }

    static getById(id) {
        return users.find(u => u.id === id);
    }

    static create(email, password, name) {
        const id = users.length + 1;
        const user = { id, email, password, name };
        users.push(user);
        return user;
    }

    static update(id, email, password, name) {
        const user = users.find(u => u.id === id);
        if (user) {
            user.email = email;
            user.password = password;
            user.name = name;
        }
        return user;
    }

    static delete(id) {
        const index = users.findIndex(u => u.id === id);
        if (index !== -1) {
            const deletedUser = users.splice(index, 1)[0];
            return deletedUser;
        }
        return null;
    }
}

module.exports = User;