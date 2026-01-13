import db from "../config/db.js";

//menampilkan data
//saya ingin menampilkan data dari tabel users
//sql ? SELECT * FROM users
export const getUsers = (req, res) => {
  db.query("SELECT * FROM users", (err, results) => {
    //jika ada error
    if (err) {
      return res.status(500).json({ message: err });
    }

    //jika tidak ada error
    res.json(results);
  });
};

//insert data
//saya ingin menyimpan data ke tabel users
//sql? INSERT INTO users (name, email, password) VALUES (?, ? ,?)
export const saveUser = (req, res) => {
  const { name, email, password } = req.body;

  db.query(
    "INSERT INTO users (name, email, password) VALUES (?,?,?)",
    [name, email, password],
    (err, results) => {
      //jika ada error
      if (err) {
        return res.status(500).json({ message: err });
      }

      //jika tidak ada error
      res.json({
        id: results.insertId,
        name: name,
        emai: email,
      });
    }
  );
};

//show data by id
//MENAMPILKAN DATA USERS YANG ID ADALAH =3
//sql? SELECT * FROM users where ID=3
export const getUserById = (req, res) => {
  const { id } = req.params;

  db.query("SELECT * FROM users where id=?", [id], (err, results) => {
    if (err) {
      return res.status(500).json({ message: err });
    }

    //cek id ada atau tidak
    if (results.length === 0) {
      return res.status(404).json({ message: "Data tidak ditemukan" });
    }

    //jika tidak ada error
    res.json(results[0]);
  });
};

//update data
//saya ingin mengupdate nama di tabel user yang id nya adalah 3
//sql? UPDATE users set name=?, email=? WHERE id=3
export const updateUser = (req, res) => {
  const { id } = req.params;
  const { name, email } = req.body;

  db.query(
    "UPDATE users set name=?, email=? WHERE id=?",
    [name, email, id],
    (err, result) => {
      if (err) {
        return res.status(500).json({ message: err });
      }

      res.json({ message: "Data berhasil diupdate" });
    }
  );
};

//delete data
//saya ingin menghapus data user yang idnya adalah = 3
//sql? DELETE FROM users WHERE id=3
export const deleteUser = (req, res) => {
  const { id } = req.params;

  db.query("DELETE FROM users WHERE id=?", [id], (err, result) => {
    if (err) {
      return res.status(500).json({ message: err });
    }

    res.json({ message: "Data berhasil dihapus" });
  });
};
