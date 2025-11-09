const prisma = require('../config/prisma');
const { emitToUser } = require('../socket');

async function createLead(req, res) {
  const { firstName, lastName, company, email, phone, ownerId } = req.body;
  const data = {
    firstName,
    lastName,
    company,
    email,
    phone,
    ownerId: ownerId || req.user.id,
    history: [{ event: 'created', by: req.user.id, at: new Date().toISOString() }]
  };
  const lead = await prisma.lead.create({ data });
  // notify owner if any
  try { emitToUser(lead.ownerId, 'lead:created', lead); } catch(e){/* ignore */ }
  res.status(201).json(lead);
}

async function listLeads(req, res) {
  const { status, ownerId } = req.query;
  const where = {};
  if (status) where.status = status;
  if (ownerId) where.ownerId = ownerId;
  // Sales only see their leads unless manager/admin
  if (req.user.role === 'SALES') where.ownerId = req.user.id;
  const leads = await prisma.lead.findMany({
    where,
    include: { owner: { select: { id: true, email: true, name: true } } },
    orderBy: { updatedAt: 'desc' }
  });
  res.json(leads);
}

async function getLead(req, res) {
  const { id } = req.params;
  const lead = await prisma.lead.findUnique({
    where: { id },
    include: { activities: { orderBy: { createdAt: 'desc' } }, owner: true }
  });
  if (!lead) return res.status(404).json({ message: 'Lead not found' });
  // sales access check
  if (req.user.role === 'SALES' && lead.ownerId !== req.user.id) {
    return res.status(403).json({ message: 'Forbidden' });
  }
  res.json(lead);
}

async function updateLead(req, res) {
  const { id } = req.params;
  const { firstName, lastName, company, email, phone, ownerId, status } = req.body;

  const lead = await prisma.lead.findUnique({ where: { id }});
  if (!lead) return res.status(404).json({ message: 'Lead not found' });

  // sales can only update their own
  if (req.user.role === 'SALES' && lead.ownerId !== req.user.id) {
    return res.status(403).json({ message: 'Forbidden' });
  }

  const history = Array.isArray(lead.history) ? lead.history : JSON.parse(JSON.stringify(lead.history || '[]'));
  const change = { event: 'updated', by: req.user.id, at: new Date().toISOString(), changes: {} };
  if (ownerId && ownerId !== lead.ownerId) change.changes.owner = { from: lead.ownerId, to: ownerId };
  if (status && status !== lead.status) change.changes.status = { from: lead.status, to: status };
  // record fields changed
  ['firstName','lastName','company','email','phone'].forEach(k => {
    if (req.body[k] && req.body[k] !== lead[k]) change.changes[k] = { from: lead[k], to: req.body[k] };
  });
  history.push(change);

  const updated = await prisma.lead.update({
    where: { id },
    data: { firstName, lastName, company, email, phone, ownerId, status, history }
  });

  // emit notification to owner
  try { emitToUser(updated.ownerId, 'lead:updated', updated); } catch(e){}

  res.json(updated);
}

async function deleteLead(req, res) {
  const { id } = req.params;
  const lead = await prisma.lead.findUnique({ where: { id }});
  if (!lead) return res.status(404).json({ message: 'Lead not found' });
  await prisma.activity.deleteMany({ where: { leadId: id }});
  await prisma.lead.delete({ where: { id }});
  res.json({ ok: true });
}

module.exports = { createLead, listLeads, getLead, updateLead, deleteLead };