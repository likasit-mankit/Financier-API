import express from 'express';
import cors from 'cors';
import transactionRoutes from './routes/transactions.js';



const app = express();
app.use(cors());
app.use(express.json());

// ใช่งาน Router ที่แยกออกมา
app.use('/transactions', transactionRoutes);


const PORT = 3001;
app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
});