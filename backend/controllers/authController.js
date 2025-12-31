import bcrypt from 'bcryptjs';

const users = [];

export async function signUp(req, res) {
  try {
    const { name = '', email = '', password = '' } = req.body || {};
    if (!name || !email || !password) {
      return res.status(400).json({ error: 'name, email, password required' });
    }
    const existing = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (existing) {
      return res.status(409).json({ error: 'Email already registered' });
    }
    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(password, salt);
    const user = { id: String(Date.now()), name, email, passwordHash: hash };
    users.push(user);
    return res.status(201).json({ id: user.id, name: user.name, email: user.email });
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Internal error' });
  }
}

export async function signIn(req, res) {
  try {
    const { email = '', password = '' } = req.body || {};
    if (!email || !password) {
      return res.status(400).json({ error: 'email and password required' });
    }
    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    return res.json({ id: user.id, name: user.name, email: user.email });
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Internal error' });
  }
}




