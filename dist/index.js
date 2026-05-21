"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const app = (0, express_1.default)();
const port = 3000; // The port your express server will be running on.
// Enable URL-encoded form data parsing
app.use(express_1.default.urlencoded({ extended: true }));
// Middleware to parse JSON bodies
app.use(express_1.default.json());
// Basic route
app.get('/', (req, res) => {
    res.send('Hello, TypeScript + Express!');
});
// Start the server
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
