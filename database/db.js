//Aquí vamos a importar la librería para enlazar al servidor mongo
import mongoose from 'mongoose'

//Vamos a realizar una conexión asincrónica
const connectToDB = async () => {
  await mongoose.connect(process.env.URI).then((res) => {
    console.log('Connected to MongoDB')
  })
}

export default connectToDB

