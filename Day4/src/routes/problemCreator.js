const express = require('express');
const { get } = require('mongoose');
const { create } = require('../models/user');
const problemRouter = express.Router();
const adminMiddleware = require("../middleware/adminMiddleware");


// create APIs
problemRouter.post("/create",adminMiddleware, createProblem);
problemRouter.patch("/update/:id",updateProblem);
problemRouter.delete("/delete/:id",deleteProblem);

problemRouter.get("/:id",getProblemById);
problemRouter.get("/",getAllProblems);
problemRouter.get("/user", problemsSolvedByUser);
