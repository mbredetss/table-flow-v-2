import 'dotenv/config';
import { Pool } from 'pg';

export const seedCategory = async (poolInstance) => {
  const pool = poolInstance || new Pool();

  try {
    const { rows } = await pool.query('SELECT COUNT(*)::int AS count FROM menu_categories');
    if (rows[0].count > 0) {
      console.log(`Menu categories already seeded (${rows[0].count} found), skipping.`);
      return;
    }

    const categories = ['Food', 'Drinks', 'Desserts'];
    for (const category of categories) {
      await pool.query({
        text: 'INSERT INTO menu_categories (name) VALUES ($1)',
        values: [category],
      });
    }
  } finally {
    if (!poolInstance) {
      await pool.end();
    }
  }
};

if (process.argv[1] && process.argv[1].replace(/\\/g, '/').endsWith('/scripts/seed-category.js')) {
  seedCategory()
    .then(() => {
      console.log('Menu categories seeded successfully');
      process.exit(0);
    })
    .catch((err) => {
      console.error('Failed to seed menu categories:', err);
      process.exit(1);
    });
}
