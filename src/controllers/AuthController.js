const jwt = require('jsonwebtoken');

exports.login = (req, res) => {
  const { username, password } = req.body;

  // Credenciais padrão para o desafio
  if (username === 'admin' && password === 'jitterbit123') {
    const token = jwt.sign({ user: username }, process.env.JWT_SECRET, { expiresIn: '1h' });
    return res.json({ auth: true, token: `Bearer ${token}` });
  }

  return res.status(401).json({ error: 'Credenciais inválidas' });
};