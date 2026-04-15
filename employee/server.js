const express = require("express");
const app = express();

const employees = [
  { id: 1, name: "Nguyen Van A" },
  { id: 2, name: "Tran Thi B" }
];

app.get("/employees", (req, res) => {
  res.json(employees);
});

app.listen(3003, () => {
  console.log("Employee service running on port 3003");
});
