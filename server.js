require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");

const app = express();

const errorHandler = require("./middleware/errorHandler");

const {swaggerUi,swaggerSpec}=require("./swagger/swagger");

connectDB();

app.use(cors());
app.use(express.json());


app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/students", require("./routes/studentRoutes"));
app.use(errorHandler);

app.use("/api-docs",swaggerUi.serve,swaggerUi.setup(swaggerSpec));


app.listen(process.env.PORT,()=>{
    console.log(`Server running on port ${process.env.PORT}`);
});