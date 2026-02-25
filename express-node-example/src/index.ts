import express, { Request, Response } from "express";
import taskRouter from "./routes/taskRoutes";

const app = express();
const port = process.env.PORT ? Number(process.env.PORT) : 3000;

app.use(express.json());

app.get("/", (_req: Request, res: Response) => {
  res.json({ message: "Todo API is running" });
});

app.use("/tasks", taskRouter);

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
