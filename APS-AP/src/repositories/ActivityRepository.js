const db = require("../db/db");

class ActivityRepository {

  create(activity) {
    const stmt = `
      INSERT INTO activities (id, title, description, type, difficulty)
      VALUES (?, ?, ?, ?, ?)
    `;
    return new Promise((resolve, reject) => {
      db.run(
        stmt,
        [activity.id, activity.title, activity.description, activity.type, activity.difficulty],
        function (err) {
          if (err) return reject(err);
          resolve(this.lastID);
        }
      );
    });
  }

  findById(id) {
    return new Promise((resolve, reject) => {
      db.get(
        "SELECT * FROM activities WHERE id = ?",
        [id],
        (err, row) => {
          if (err) reject(err);
          else resolve(row);
        }
      );
    });
  }
}

module.exports = ActivityRepository;
