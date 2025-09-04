import Lead from "../models/lead.model.js";

export async function createLead(payload) {
  const lead = new Lead(payload);
  return await lead.save();
}

export async function getLeads() {
  return await Lead.find();
}

export async function getLeadById(id) {
  return await Lead.findById(id);
}

export async function getDashboardStats() {
  const totalLeads = await Lead.countDocuments();

  const byStatus = await Lead.aggregate([
    {
      $group: {
        _id: { $toLower: { $ifNull: ["$status", "unknown"] } },
        count: { $sum: 1 },
      },
    },
  ]);

  const statusMap = Object.fromEntries(byStatus.map((s) => [s._id, s.count]));

  const newLeads = statusMap["new"] || 0;
  const qualifiedLeads = statusMap["qualified"] || 0;
  const converted = statusMap["converted"] || 0;

  // Define "requiring attention" as leads that are not qualified or converted
  const requiringAttention = Math.max(
    0,
    totalLeads - qualifiedLeads - converted
  );

  const conversionRate = totalLeads > 0 ? (converted / totalLeads) * 100 : 0;

  return {
    totalLeads,
    newLeads,
    requiringAttention,
    qualifiedLeads,
    conversionRate,
    byStatus: statusMap,
  };
}