const prisma = require('../config/prisma');
const { emitToUser } = require('../socket');

async function createActivity(req, res) {
  const { leadId, type, title, notes, scheduledAt } = req.body;
  if (!leadId || !type) return res.status(400).json({ message: 'leadId and type required' });

  const lead = await prisma.lead.findUnique({ where: { id: leadId }});
  if (!lead) return res.status(404).json({ message: 'Lead not found' });

  // Sales guard: only owner can add activity
  if (req.user.role === 'SALES' && lead.ownerId !== req.user.id) {
    return res.status(403).json({ message: 'Forbidden' });
  }

  const act = await prisma.activity.create({
    data: {
      leadId,
      type,
      title,
      notes,
      scheduledAt: scheduledAt ? new Date(scheduledAt) : null,
      performedBy: req.user.id
    }
  });

  // update lead history
  const history = Array.isArray(lead.history) ? lead.history : JSON.parse(JSON.stringify(lead.history || '[]'));
  history.push({ event: 'activity_created', type, by: req.user.id, at: new Date().toISOString(), title });
  await prisma.lead.update({ where: { id: leadId }, data: { history } });

  // emit real-time event to owner
  try { emitToUser(lead.ownerId, 'activity:created', { activity: act, leadId }); } catch(e){}

  res.status(201).json(act);
}

async function activitiesForLead(req, res) {
  const { leadId } = req.params;
  const lead = await prisma.lead.findUnique({ where: { id: leadId }});
  if (!lead) return res.status(404).json({ message: 'Lead not found' });
  if (req.user.role === 'SALES' && lead.ownerId !== req.user.id) {
    return res.status(403).json({ message: 'Forbidden' });
  }
  const activities = await prisma.activity.findMany({ where: { leadId }, orderBy: { createdAt: 'desc' }});
  res.json(activities);
}

module.exports = { createActivity, activitiesForLead };