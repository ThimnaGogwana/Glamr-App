const db = require('./config/db');

async function seed() {
  try {
    // Insert sample user
    const [userResult] = await db.execute(
      'INSERT INTO users (name, surname, username, email, password) VALUES (?, ?, ?, ?, ?)',
      ['Glamour', 'SH', 'glamoursh', 'glamour@example.com', 'password']
    );
    const userId = userResult.insertId;
    console.log('User inserted with ID:', userId);

    // Insert sample post
    const [postResult] = await db.execute(
      'INSERT INTO posts (user_id, title, description, image_url, product_links, hashtags) VALUES (?, ?, ?, ?, ?, ?)',
      [userId, 'Sample Post', 'This is a sample post with tags.', 'https://via.placeholder.com/600x800', JSON.stringify({ 'Top': 'https://example.com/top', 'Jean': 'https://example.com/jean', 'Shoes': 'https://example.com/shoes' }), JSON.stringify(['fashion', 'outfit'])]
    );
    const postId = postResult.insertId;
    console.log('Post inserted with ID:', postId);

    // Insert tags
    const tags = ['Top', 'Jean', 'Shoes'];
    for (const tagName of tags) {
      const [tagResult] = await db.execute('INSERT INTO tags (name) VALUES (?) ON DUPLICATE KEY UPDATE id=LAST_INSERT_ID(id)', [tagName]);
      const tagId = tagResult.insertId;
      await db.execute('INSERT INTO post_tags (post_id, tag_id) VALUES (?, ?)', [postId, tagId]);
    }

    console.log('Seeding completed.');
  } catch (err) {
    console.error('Error seeding database:', err);
  } finally {
    process.exit();
  }
}

seed();
