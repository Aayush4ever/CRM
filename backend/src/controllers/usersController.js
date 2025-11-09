const prisma = require('../config/prisma');
const bcrypt = require('bcryptjs');

async function listUsers(req, res) {
  const users = await prisma.user.findMany({ select: { id: true, email: true, name: true, role: true, createdAt: true }});
  res.json(users);
}

async function me(req, res) {
  const user = await prisma.user.findUnique({ where: { id: req.user.id }, select: { id: true, email: true, name: true, role: true }});
  res.json(user);
}

async function getUser(req, res) {
  const { id } = req.params;
  const user = await prisma.user.findUnique({ where: { id }, select: { id: true, email: true, name: true, role: true }});
  if (!user) return res.status(404).json({ message: 'User not found' });
  res.json(user);
}

async function createUser(req, res) {
  const { email, password, name, role } = req.body;
  if (!email || !password) return res.status(400).json({ message: 'email & password required' });
  const exist = await prisma.user.findUnique({ where: { email } });
  if (exist) return res.status(409).json({ message: 'Email exists' });
  const hashed = await bcrypt.hash(password, 10);
  const user = await prisma.user.create({ data: { email, name, password: hashed, role: role || 'SALES' }});
  res.status(201).json({ id: user.id, email: user.email, name: user.name, role: user.role });
}

async function updateUser(req, res) {
  const { id } = req.params;
  const { name, role } = req.body;
  const user = await prisma.user.update({ where: { id }, data: { name, role }});
  res.json({ id: user.id, email: user.email, name: user.name, role: user.role });
}

async function deleteUser(req, res) {
  const { id } = req.params;
  await prisma.user.delete({ where: { id }});
  res.json({ ok: true });
}

module.exports = { listUsers, me, getUser, createUser, updateUser, deleteUser };