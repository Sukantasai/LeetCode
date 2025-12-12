const express = require('express')
const problemRouter = express.Router();


// create APIs
problemRouter.post("/create",problemCreate);
problemRouter.patch("/update/:id",problemUpdate);
problemRouter.delete("/delete/:id",problemDelete);

problemRouter.get("/:id",problemFetch);
problemRouter.get("/",problemFetchAll);
problemRouter.get("/user", problemsSolvedByUser);
