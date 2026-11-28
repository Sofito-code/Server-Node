import app from './src/app.js'
import { connectToMongoDB } from './src/db.js'

// 3. se pone a escuchar
app.listen(3000, () => {
  connectToMongoDB();
  console.log('Servidor listo en http://localhost:3000')
})

