import express, { Request, Response } from 'express';
import productsRoutes from '@/routes/products/productsRouter';

const port = 3000;

const app = express();

app.get('/', (_req: Request, res: Response) => {
  res.send('Hello World!');
});

app.use('/products', productsRoutes);

app.listen(port, () => {
  console.log(`Example app listeninig on port ${port}`);
});
