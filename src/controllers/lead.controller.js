import { createLead, getLeads, getLeadById, getDashboardStats } from "../services/lead.service.js";

export const createLeadController = async (req, res, next) => {
  try {
    const data = await createLead(req.body);
    res.status(201).json({ success: true, data });
  } catch (error) {
    next(error);
  }
}


export const getLeadsController = async (req, res, next) => {
  try {
    const data = await getLeads();
    res.status(200).json({ success: true, data });
  } catch (error) {
    next(error);
  }
}


export const getLeadByIdController = async (req, res, next) => {
  try {
    const data = await getLeadById(req.params.id);
    if (!data) {
      return res.status(404).json({ success: false, message: "Lead not found" });
    }
    res.status(200).json({ success: true, data });
  } catch (error) {
    next(error);
  }
}

export const getDashboardController = async (req, res, next) => {
  try {
    const data = await getDashboardStats();
    res.status(200).json({ success: true, data });
  } catch (error) {
    next(error);
  }
}