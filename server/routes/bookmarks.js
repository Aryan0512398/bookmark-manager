import express from "express"
import fs from "fs"

const router = express.Router()

const DATA_FILE = "./data.json"

// Helper to read data
const readData = () => {
  const data = fs.readFileSync(DATA_FILE)
  return JSON.parse(data)
}

// Helper to write data
const writeData = (data) => {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2))
}

/*
GET /api/bookmarks
GET /api/bookmarks?search=github
GET /api/bookmarks?category=1
*/

router.get("/", (req, res) => {

  const { search, category } = req.query

  const data = readData()
  let bookmarks = data.bookmarks

  if (search) {
    bookmarks = bookmarks.filter(b =>
      b.title.toLowerCase().includes(search.toLowerCase()) ||
      (b.description && b.description.toLowerCase().includes(search.toLowerCase()))
    )
  }

  if (category) {
    bookmarks = bookmarks.filter(b => b.categoryId == category)
  }

  res.json({ bookmarks })
})


// CREATE BOOKMARK
router.post("/", (req, res) => {

 const data = readData()

 const newBookmark = {
  id: Date.now(),
  title: req.body.title,
  url: req.body.url,
  description: req.body.description,
  categoryId: req.body.categoryId,
  clicks: 0
 }

 data.bookmarks.push(newBookmark)

 writeData(data)

 res.json(newBookmark)

})


// UPDATE BOOKMARK
router.put("/:id", (req, res) => {

  const id = parseInt(req.params.id)

  const data = readData()

  const index = data.bookmarks.findIndex(b => b.id === id)

  if (index === -1) {
    return res.status(404).json({ message: "Bookmark not found" })
  }

  data.bookmarks[index] = {
    ...data.bookmarks[index],
    ...req.body
  }

  writeData(data)

  res.json(data.bookmarks[index])

})


// DELETE BOOKMARK
router.delete("/:id", (req, res) => {

  const id = parseInt(req.params.id)

  const data = readData()

  data.bookmarks = data.bookmarks.filter(b => b.id !== id)

  writeData(data)

  res.json({ message: "Bookmark deleted" })

})
// CLICK BOOKMARK
router.post("/click/:id", (req, res) => {

  const data = readData()

  const bookmark = data.bookmarks.find(
    b => b.id == req.params.id
  )

  if (bookmark) {
    bookmark.clicks = (bookmark.clicks || 0) + 1
  }

  writeData(data)

  res.json({ success: true })

})

export default router