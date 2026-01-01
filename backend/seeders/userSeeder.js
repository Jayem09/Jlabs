const sqlite3 = require('sqlite3').verbose();
const bcrypt = require('bcryptjs');
const path = require('path');

const dbPath = path.join(__dirname, '..', 'database.sqlite');
const db = new sqlite3.Database(dbPath);

async function seedUsers() {
  const users = [
    {
      email: 'admin@example.com',
      password: 'password123'
    },
    {
      email: 'user@example.com',
      password: 'password123'
    }
  ];

  db.serialize(async () => {
    // Create table if it doesn't exist
    db.run(`CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`, (err) => {
      if (err) {
        console.error('Error creating table:', err);
        return;
      }
      console.log('Table created/verified');
    });

    // Clear existing users
    db.run('DELETE FROM users', (err) => {
      if (err) {
        console.error('Error clearing users:', err);
        return;
      }
      console.log('Cleared existing users');
    });

    // Insert seeded users
    for (const user of users) {
      const hashedPassword = await bcrypt.hash(user.password, 10);
      
      db.run(
        'INSERT INTO users (email, password) VALUES (?, ?)',
        [user.email, hashedPassword],
        function(err) {
          if (err) {
            console.error(`Error seeding user ${user.email}:`, err.message);
          } else {
            console.log(`Seeded user: ${user.email} (ID: ${this.lastID})`);
          }
        }
      );
    }

    console.log('\nUser seeding completed!');
    console.log('You can login with:');
    console.log('Email: admin@example.com, Password: password123');
    console.log('Email: user@example.com, Password: password123');
    console.log('\nClosing database connection...');
    
    setTimeout(() => {
      db.close((err) => {
        if (err) {
          console.error('Error closing database:', err);
        } else {
          console.log('Database connection closed.');
          process.exit(0);
        }
      });
    }, 1000);
  });
}

seedUsers();
