import express from 'express'
import cookieparser from 'cookie-parser'
import userRoutes from './src/routes/userRoutes.js'
import productRoutes from './src/routes/productRoutes.js'

const app = express()

app.use(express.json());
app.use(cookieparser());

app.use('/api/user',userRoutes);

app.use('/api/products',productRoutes);

export default app