const Record = require("../models/record");

const buildUserFilter = (req) => {
  const filter = {};
  if (req.user.role !== "admin") {
    filter.user = req.user.id;
  } else if (req.query.userId) {
    filter.user = req.query.userId;
  }
  return filter;
};

exports.getSummary = async (req, res) => {
  try {
    const records = await Record.find(buildUserFilter(req));

    let income = 0;
    let expense = 0;

    records.forEach(r => {
      if (r.type === "income") income += r.amount;
      else expense += r.amount;
    });

    res.json({
      totalIncome: income,
      totalExpense: expense,
      balance: income - expense,
      recordCount: records.length
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.categoryWise = async (req, res) => {
  try {
    const records = await Record.find(buildUserFilter(req));
    const result = {};

    records.forEach(r => {
      if (!result[r.category]) result[r.category] = 0;
      result[r.category] += r.amount;
    });

    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.monthlyTrends = async (req, res) => {
  try {
    const records = await Record.find(buildUserFilter(req));
    const result = {};

    records.forEach(r => {
      const date = new Date(r.date);
      const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
      result[monthKey] = (result[monthKey] || 0) + r.amount;
    });

    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.recentActivity = async (req, res) => {
  try {
    const filter = buildUserFilter(req);
    const recent = await Record.find(filter).sort({ date: -1 }).limit(10);
    res.json(recent);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};