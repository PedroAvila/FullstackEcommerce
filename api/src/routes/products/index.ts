import { Request, Response, Router } from "express";

// products endpoints
const router = Router();

router.get("/", (req: Request, res: Response) => {
  res.send("The list of products 123");
});

router.get("/:id", (req: Request, res: Response) => {
  console.log(req.params);
  res.send("A products");
});

router.post("/", (req: Request, res: Response) => {
  res.send("New product created");
});

export default router;
