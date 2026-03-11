import express from "express"
import fs from "fs"

const router = express.Router()

const DATA_FILE = "./data.json"

const readData = () => {
  const data = fs.readFileSync(DATA_FILE)
  return JSON.parse(data)
}

const writeData = (data) => {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2))
}


// GET categories
router.get("/", (req, res) => {

  const data = readData()

  const categoriesWithCount = data.categories.map(category => {

    const count = data.bookmarks.filter(
      bookmark => bookmark.categoryId === category.id
    ).length

    return {
      ...category,
      bookmarkCount: count
    }

  })

  res.json({
    categories: categoriesWithCount
  })

})


// CREATE category
router.post("/", (req, res) => {

  const { name } = req.body

  const data = readData()

  const newCategory = {
    id: Date.now(),
    name
  }

  data.categories.push(newCategory)

  writeData(data)

  res.status(201).json(newCategory)

})


// DELETE category
router.delete("/:id", (req, res) => {

  const id = parseInt(req.params.id)

  const data = readData()

  data.categories = data.categories.filter(c => c.id !== id)

  writeData(data)

  res.json({ message: "Category deleted" })

})

export default router