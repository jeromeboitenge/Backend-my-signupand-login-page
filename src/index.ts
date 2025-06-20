import { error } from 'console';
import dotenv from 'dotenv'

dotenv.config()


import mongoose from 'mongoose'
import express from 'express'
import userRoutes from './routes/userRouter'




const url=process.env.DB_URL as string

const app = express();
const PORT = process.env.PORT || 3000;




mongoose.connect(url)
.then(()=>{
  console.log({message:'DB Connected'})
  
})
.catch((error)=>{
  console.log({Error:'Error to conect to DB',error})
})

app.use(express.json())



app.use(userRoutes)



// app.get('/', (req: Request, res: Response) => {
//   res.json({ message: 'Hello from Express + TypeScript!' });
// });

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
