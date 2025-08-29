const db = require("./../config/db.config");

const getAllDistrict = (req, res) => {
  db.query(`SELECT * FROM district`, (error, result) => {
    if (error) {
      return res.status(400).json({
        message: "Malumot olishda xatolik!",
        error: error,
      });
    }
    res.status(201).json({
      message: "Malumot olindi!",
      result: result,
    });
  });
};

const createDistrict = (req, res) => {
  const { name } = req.body;
  db.query(`INSERT INTO district(name) VALUES (?)`, [name], (error, result) => {
    if (error) {
      return res.status(401).json({
        message: "Malumot qo'shishda xatolik",
        error: error,
      });
    }
    res.status(201).json({
      message: "Malumot qo'shildi!",
      result: result.insertId,
    });
  });
};

const updateDistrict = (req, res) => {
  const { id } = req.params;
  const { name } = req.body;
  db.query(
    `UPDATE district SET name=? WHERE id=?`,
    [name, id],
    (error, result) => {
      if (error) {
        return res.status(401).json({
          message: "Malumot o'zgartrishda xatolik",
          error: error,
        });
      }
      res.status(201).json({
        message: "Malumot o'zgartrildi!",
        result: result.insertId,
      });
    }
  );
};

const deleteDistrict = (req, res) => {
  const { id } = req.params;
  db.query(`DELETE FROM district WHERE id=?`, [id], (error, result) => {
    if (error) {
      return res.status(401).json({
        message: "Malumot o'chirishda xatolik",
        error: error,
      });
    }
    res.status(201).json({
      message: "Malumot o'chirildi!",
      result: result.insertId,
    });
  });
};

const getOneDistrict = (req, res) => {
  const { id } = req.params;
  db.query(`SELECT * FROM district WHERE id=?`, [id], (error, result) => {
    if (error) {
      return res.status(401).json({
        message: "Bitta malumot olishda xatolik!",
        error: error,
      });
    }
    res.status(201).json({
      message: "Bitta malumot keldi!",
      result: result.insertId,
    });
  });
};

module.exports = {
  getAllDistrict,
  createDistrict,
  updateDistrict,
  deleteDistrict,
  getOneDistrict,
};
