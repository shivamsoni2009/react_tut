const express = require('express')
const cors = require('cors')
const app = express();
app.use(cors())
app.use(express.json())
const data = []

let counterId = 1
app.get("/items", (req, res) => {
  res.json(data);
});

app.post("/items", (req, res) => {
  const item = { id: counterId++, value: req.body.value };
  data.push(item);
  res.json({ message: "Item created", item });
});
app.put('/items/:id',(req,res)=>{
    const id = parseInt(req.params.id)
    const item = data.find(i=>i.id===id)
    if(item){
        item.value = req.body.value
    res.json({ message: "Item updated", item });
  } else {
    res.status(404).json({ message: "Item not found" });
  }
})

app.delete('/items/:id',(req,res)=>{
    const id = parseInt(req.params.id)
    let findItem = data.findIndex(i=>i.id===id)
    if(findItem>-1){

        let deletedItem = data.splice(findItem,1)
        return res.json({message:"item has deleted successfully",item: deletedItem[0]})
    }
})
app.listen(5000,(req,res)=>{
    console.log("server is running on port 5000")
})