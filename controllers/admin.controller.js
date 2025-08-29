const db = require("./../config/db.config");

const getAllAdmin = (req, res) => {
  db.query(`SELECT * FROM admin`, (error, result) => {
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

const createAdmin = (req, res) => {
  const { full_name, email, password, phone_number, is_active, is_creator } =
    req.body;
  db.query(
    `INSERT INTO admin(full_name, email, password, phone_number, is_active, is_creator) VALUES (?,?,?,?,?,?)`,
    [full_name, email, password, phone_number, is_active, is_creator],
    (error, result) => {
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
    }
  );
};

const updateAdmin = (req, res) => {
  const { id } = req.params;
  const { full_name, email, password, phone_number, is_active, is_creator } =
    req.body;
  db.query(
    `UPDATE admin SET full_name=?, email=?, password=?, phone_number=?, is_active=?, is_creator=? WHERE id=?`,
    [full_name, email, password, phone_number, is_active, is_creator, id],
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

const deleteAdmin = (req, res) => {
  const { id } = req.params;
  db.query(`DELETE FROM admin WHERE id=?`, [id], (error, result) => {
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

const getOneAdmin = (req, res) => {
  const { id } = req.params;
  db.query(`SELECT * FROM admin WHERE id=?`, [id], (error, result) => {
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
  getAllAdmin,
  createAdmin,
  updateAdmin,
  deleteAdmin,
  getOneAdmin,
};
