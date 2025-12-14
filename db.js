const path = require('path')
const fs = require('fs').promises

const file = path.join(__dirname, 'db.json')

const db = {
  data: null,
  async read() {
    try {
      const txt = await fs.readFile(file, 'utf8')
      this.data = JSON.parse(txt)
    } catch (err) {
      // if file doesn't exist or invalid, initialize
      this.data = { users: [], posts: [], follows: [], likes: [], comments: [] }
      await this.write()
    }
  },
  async write() {
    await fs.writeFile(file, JSON.stringify(this.data, null, 2), 'utf8')
  }
}

async function init() {
  await db.read()
  db.data ||= { users: [], posts: [], follows: [], likes: [], comments: [] }
  await db.write()
}

module.exports = { db, init }
