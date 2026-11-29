import app from './src/app.js'
import { connectToMongoDB } from './src/db.js'

const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
  connectToMongoDB();
  console.log(`Servidor listo en http://localhost:${PORT}`)
})