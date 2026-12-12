import express, { Request, Response, json, urlencoded } from 'express';
import productsRoutes from '@/routes/products/productsRouter';

const port = 3000;

const app = express();

app.use(urlencoded({ extended: false }));
app.use(json());

app.get('/', (_req: Request, res: Response) => {
  res.send('Hello World!');
});

app.use('/products', productsRoutes);

app.listen(port, () => {
  console.log(`Example app listeninig on port ${port}`);
});
