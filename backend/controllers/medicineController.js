const Medicine = require("../models/medicine");

exports.dashboard = async (req, res) => {
  const medicines = await Medicine.find({ userId: req.session.userId });
  res.render("dashboard", { medicines });
};

exports.addMedicinePage = (req, res) => {
  res.render("add-medicine");
};

exports.addMedicine = async (req, res) => {
  const count = await Medicine.countDocuments({ userId: req.session.userId });

  if (count >= 5) {
    return res.render("add-medicine", { error: "Only 5 medicines allowed" });
  }

  await Medicine.create({
    userId: req.session.userId,
    name: req.body.name,
    stock: req.body.stock
  });

  res.redirect("/dashboard");
};

exports.deleteMedicine = async (req, res) => {
  await Medicine.deleteOne({
    _id: req.params.id,
    userId: req.session.userId
  });
  res.redirect("/dashboard");
};
