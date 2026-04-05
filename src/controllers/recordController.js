const Record = require("../models/record");

const validateRecordInput = ({ amount, type, category, date }) => {
  if (amount === undefined || amount === null || isNaN(amount)) {
    return "Amount is required and must be a number";
  }
  if (!["income", "expense"].includes(type)) {
    return "Type must be either income or expense";
  }
  if (!category || typeof category !== "string") {
    return "Category is required";
  }
  if (!date || isNaN(new Date(date).getTime())) {
    return "A valid date is required";
  }
  return null;
};

// CREATE
exports.createRecord = async (req, res) => {
  try {
    const error = validateRecordInput(req.body);
    if (error) return res.status(400).json({ message: error });

    const record = await Record.create({
      amount: req.body.amount,
      type: req.body.type,
      category: req.body.category,
      date: new Date(req.body.date),
      note: req.body.note || "",
      user: req.user.id
    });

    res.status(201).json(record);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// LIST
exports.getRecords = async (req, res) => {
  try {
    const { type, category, startDate, endDate, search, page = 1, limit = 50 } = req.query;
    const filter = {};

    if (req.user.role !== "admin") {
      filter.user = req.user.id;
    } else if (req.query.userId) {
      filter.user = req.query.userId;
    }

    if (type) filter.type = type;
    if (category) filter.category = category;

    if (startDate || endDate) {
      filter.date = {};
      if (startDate && !isNaN(new Date(startDate).getTime())) {
        filter.date.$gte = new Date(startDate);
      }
      if (endDate && !isNaN(new Date(endDate).getTime())) {
        filter.date.$lte = new Date(endDate);
      }
    }

    if (search) {
      filter.note = { $regex: search, $options: "i" };
    }

    const parsedLimit = Math.min(parseInt(limit, 10) || 50, 100);
    const parsedPage = Math.max(parseInt(page, 10) || 1, 1);
    const skip = (parsedPage - 1) * parsedLimit;

    const records = await Record.find(filter)
      .sort({ date: -1 })
      .skip(skip)
      .limit(parsedLimit);

    const total = await Record.countDocuments(filter);

    res.json({ page: parsedPage, limit: parsedLimit, total, records });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET BY ID
exports.getRecordById = async (req, res) => {
  try {
    const record = await Record.findById(req.params.id);
    if (!record) return res.status(404).json({ message: "Record not found" });

    if (req.user.role !== "admin" && record.user.toString() !== req.user.id) {
      return res.status(403).json({ message: "Access denied" });
    }

    res.json(record);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// UPDATE
exports.updateRecord = async (req, res) => {
  try {
    const record = await Record.findById(req.params.id);
    if (!record) return res.status(404).json({ message: "Record not found" });

    if (req.user.role !== "admin" && record.user.toString() !== req.user.id) {
      return res.status(403).json({ message: "Access denied" });
    }

    const updates = {
      amount: req.body.amount ?? record.amount,
      type: req.body.type ?? record.type,
      category: req.body.category ?? record.category,
      date: req.body.date ? new Date(req.body.date) : record.date,
      note: req.body.note ?? record.note
    };

    const error = validateRecordInput(updates);
    if (error) return res.status(400).json({ message: error });

    Object.assign(record, updates);
    await record.save();
    res.json(record);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE
exports.deleteRecord = async (req, res) => {
  try {
    const record = await Record.findById(req.params.id);
    if (!record) return res.status(404).json({ message: "Record not found" });

    if (req.user.role !== "admin" && record.user.toString() !== req.user.id) {
      return res.status(403).json({ message: "Access denied" });
    }

    await record.remove();
    res.json({ message: "Record deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};