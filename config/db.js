import mysql from "mysql2";
import dotenv from "dotenv";

dotenv.config();

//perintah koneksi
const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

//menjalakan koneksi
db.connect((error) => {
  //jika ada error
  if (error) {
    console.error(`
        Error Koneksi ke 
        Database : ${error}`);
    return;
  }

  //jika tidak ada error
  console.log("MySQL Berhasil connect!");
});

export default db;
