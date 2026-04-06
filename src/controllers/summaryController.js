const Record = require("../models/Record");

exports.getSummary = async (req, res) => {
  try {
    console.log(`User ${req.user._id} (${req.user.role}) fetching summary`);
    let matchStage = {};

    if (req.user.role !== "admin") {
      matchStage.createdBy = req.user._id;
    }

    const result = await Record.aggregate([
      { $match: matchStage },
      {
        $group: {
          _id: "$type",
          total: { $sum: "$amount" }
        }
      }
    ]);

    let income = 0;
    let expense = 0;

    result.forEach(item => {
      if (item._id === "income") income = item.total;
      if (item._id === "expense") expense = item.total;
    });

    res.json({
      totalIncome: income,
      totalExpense: expense,
      netBalance: income - expense
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getCategorySummary = async (req, res) => {
  try {
    console.log(`User ${req.user._id} (${req.user.role}) fetching category summary`);
      let matchStage = {};

    if (req.user.role !== "admin") {
      matchStage.createdBy = req.user._id;
    }

    const result = await Record.aggregate([
      { $match: matchStage },
      {
        $group: {
          _id: "$category",
          total: { $sum: "$amount" }
        }
      }
    ]);

    res.json(result);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getRecent = async (req, res) => {
  try {
    console.log(`User ${req.user._id} (${req.user.role}) fetching recent records`);
      let filter = {};

    if (req.user.role !== "admin") {
      filter.createdBy = req.user._id;
    }
    const records = await Record.find(filter)
      .sort({ createdAt: -1 })
      .limit(5);

    res.json(records);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getMonthlyTrends = async (req, res) => {
  try {
    console.log(`User ${req.user._id} (${req.user.role}) fetching monthly trends`);
    let matchStage = {};

    if (req.user.role !== "admin") {
      matchStage.createdBy = req.user._id;
    }

    const result = await Record.aggregate([
      { $match: matchStage },
      {
        $group: {
          _id: {
            month: { $month: "$date" },
            year: { $year: "$date" }
          },
          total: { $sum: "$amount" }
        }
      },
      { $sort: { "_id.year": 1, "_id.month": 1 } }
    ]);

    res.json(result);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};