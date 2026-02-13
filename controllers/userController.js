let users = [
  { id: 1, name: "Amit", email: "amit@gmail.com" },
  { id: 2, name: "Riya", email: "riya@gmail.com" }
];

// GET /users
exports.getAllUsers = (req, res) => {
  res.json(users);
};

// POST /users
exports.createUser = (req, res) => {
  const newUser = {
    id: users.length + 1,
    name: req.body.name,
    email: req.body.email
  };

  users.push(newUser);
  res.status(201).json(newUser);
};
