import express, { Application, Request, Response } from "express";
import userRoutes from "./routes/user.route";

const app: Application = express();
const port = 3000;

// Enable URL-encoded form data parsing
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Routes
app.use("/users", userRoutes);

// Basic route
app.get('/', (req: Request, res: Response) => {
  res.send('Hello, TypeScript + Express!');
});

// Start the server
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});