const express=require("express");
const cors=require("cors");
const {v4:uuid}=require("uuid");
const app=express(); app.use(cors()); app.use(express.json());
const products=[
{id:1,name:"The Divine Gaze",category:"Tradition",price:1899},{id:2,name:"Tree of Little Joys",category:"Nature",price:2199},{id:3,name:"The Colour Story",category:"Art",price:1499},{id:4,name:"A Moment of Calm",category:"Nature",price:1799},{id:5,name:"Heritage Bloom",category:"Tradition",price:2499},{id:6,name:"The Happy Place",category:"Art",price:1299},{id:7,name:"Roots & Wings",category:"Nature",price:1999},{id:8,name:"Auspicious Art",category:"Tradition",price:2299}];
const orders=[];
app.get("/api/health",(req,res)=>res.json({status:"ok",service:"Crafted Aura demo API"}));
app.get("/api/products",(req,res)=>res.json({products}));
app.get("/api/products/:id",(req,res)=>{const p=products.find(x=>x.id===+req.params.id);p?res.json(p):res.status(404).json({error:"Product not found"});});
app.post("/api/orders",(req,res)=>{const {items,customer,total}=req.body||{};if(!Array.isArray(items)||!items.length)return res.status(400).json({error:"Order must contain items"});const order={id:"CA-"+uuid().slice(0,8).toUpperCase(),items,customer:customer||{},total:Number(total)||0,status:"demo-confirmed",payment:"not-processed",createdAt:new Date().toISOString()};orders.push(order);res.status(201).json({order});});
app.get("/api/admin/orders",(req,res)=>res.json({orders}));
const port=process.env.PORT||4174;app.listen(port,()=>console.log("Crafted Aura API listening on "+port));
