import app from './app.js'
import dotenv from 'dotenv'
import connectDB from './src/config/db.js'

dotenv.config()

const PORT = process.env.PORT || 3000

connectDB().then(()=>{
    app.listen(PORT,()=>{
        console.log(`Server Is Running On PORT : ${PORT}`);
    });
});
