import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
  id: {type: String, required: true,},
  username: {type: String, required: true,},
  user_id: {type: mongoose.Schema.Types.ObjectId, ref: 'User'},
  email: {type: String, required: true,},
  amount: {type: Number, required: true,},
  items: [{
    type: mongoose.Schema.Types.ObjectId,
    quantity: Number,
  }],
  city:{type:String, required: true},
  branch:{type:String,required: true},
  comment:{type:String,required: true},
  status:{type:String, enum: ['new','completed','deleted']},
},
  {
    timestamps: true,
    collection: 'orders',
  });

export default mongoose.model('Order', orderSchema);