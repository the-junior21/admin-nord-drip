import mongoose from "mongoose";

const OrderSchema = new mongoose.Schema({
  name: String,
  phone: String,
  wilaya: String,
  commune: String,
  address: String,
  size: String,
  color: String,
  quantity: Number,
  delivery: String,
  productId: Number,
  productName:String, // keep it as Number if using your current products array
  total: Number,
  status:{
    type:String,
    enum:["pending","confirmed"],
    default:"pending",
  },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.Order || mongoose.model("Order", OrderSchema);
