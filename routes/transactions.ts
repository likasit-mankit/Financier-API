import { Router } from 'express';
import type { Request, Response } from 'express';

const router: Router = Router();

export interface Transaction {
  id: string;
  date: string;
  amount: number;
  description: string;
  category: string;
  type: 'income' | 'expense';
}

// จำลองฐานข้อมูล (In-memory data)
let transactions: Transaction[] = [
  {
    id: "1",
    date: new Date().toISOString(), // วันที่ปัจจุบัน
    amount: 34000,
    description: "เงินเดือน",
    category: "Salary",
    type: "income"
  }
];

// GET /transactions
router.get('/', (req: Request, res: Response) => {
  console.log(transactions);
  res.json(transactions);
});

router.get('/summary', (req: Request, res: Response) => {
  //summary 
  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0)
  //  การใช้จ่าย 
  const totalExpenses = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + Math.abs(t.amount), 0);
  const totalBalance: number = totalIncome - totalExpenses

  res.json({
    totalBalance,
    totalExpenses,
    totalIncome
  });


})



// POST /transactions
router.post('/', (req: Request, res: Response) => {
  const { amount, description, category, type } = req.body;
  const requiredFields = ['amount', 'description', 'category', 'type'];
  const missingField = requiredFields.find(
    field => !req.body[field] || (typeof req.body[field] === 'string' && req.body[field].trim() === "")
  );

  if (missingField) {
    const capitalizedFieldName = missingField.charAt(0).toUpperCase() + missingField.slice(1);
    return res.status(400).json({ message: `${capitalizedFieldName} is required` });
  }
  const newTransaction: Transaction = {
    id: Date.now().toString(),
    date: new Date().toISOString(),
    amount,
    description,
    category,
    type
  };
  transactions.push(newTransaction);
  res.status(201).json(newTransaction);
  console.log("✅ Created new transaction:", newTransaction);
});

// DELETE /transactions/:id
router.delete('/:id', (req: Request, res: Response) => {
  console.log(req.params);
  const { id } = req.params;
  const index = transactions.findIndex(t => t.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Transaction not found" });
  }

  transactions.splice(index, 1);
  res.status(200).json({ message: "Transaction deleted successfully" });
  console.log("🗑️ Deleted transaction with ID:", id);
});

export default router;
