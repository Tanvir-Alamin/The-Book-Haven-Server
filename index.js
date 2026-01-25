const express = require("express");
const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");
const cors = require("cors");
const app = express();
require("dotenv").config();
const port = process.env.PORT || 3000;

const uri = `mongodb+srv://${process.env.DB_USERNAME}:${process.env.DB_PASSWORD}@tanvircluster.9cveqw4.mongodb.net/?appName=TanvirCluster`;

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

app.use(cors());
app.use(express.json());
app.get("/", (req, res) => {
  res.send("server is working outside mongo");
});

async function run() {
  try {
    // await client.connect();

    const theBookHaven = client.db("TheBookHaven");
    const booksInfo = theBookHaven.collection("BooksInfo");

    // get all books
    app.get("/all-books", async (req, res) => {
      const cursor = booksInfo.find();
      const result = await cursor.toArray();
      res.send(result);
    });
    app.get("/book-details/:id", async (req, res) => {
      const id = req.params.id;
      const quarry = { _id: new ObjectId(id) };
      const result = await booksInfo.findOne(quarry);
      res.send(result);
    });
    app.put("/book-details/:id", async (req, res) => {
      const id = req.params.id;
      const updateData = req.body;
      const quarry = { _id: new ObjectId(id) };
      const result = await booksInfo.updateOne(quarry, { $set: updateData });
      res.send(result);
    });
    app.post("/all-books", async (req, res) => {
      const newBook = req.body;
      const result = await booksInfo.insertOne(newBook);
      console.log("added successful");

      res.send(result);
    });
    app.delete("/book-details/:id", async (req, res) => {
      const id = req.params.id;
      const quarry = { _id: new ObjectId(id) };
      const result = booksInfo.deleteOne(quarry);
      res.send(result);
    });

    // await client.db("admin").command({ ping: 1 });
    console.log(
      "Pinged your deployment. You successfully connected to MongoDB!",
    );
  } finally {
  }
}
run().catch(console.dir);
app.listen(port, () => {
  console.log(`server is running from ${port}`);
});
