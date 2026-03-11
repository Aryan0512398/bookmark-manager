import express from "express"
import cors from "cors"

import bookmarkRoutes from "./routes/bookmarks.js"
import categoryRoutes from "./routes/categories.js"

const app = express()

app.use(cors())
app.use(express.json())

app.use("/api/bookmarks", bookmarkRoutes)
app.use("/api/categories", categoryRoutes)

const PORT = 5000

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})