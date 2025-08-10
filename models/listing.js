const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const Review=require("./review.js");

// Creating a schema for the database
const listingSchema = new Schema({
  title: {
    type: String,
    required: true
  },
  description: String,
  image: {
  type: String,
  default:
    "https://images.unsplash.com/photo-1625505826533-5c80aca7d157?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGdvYXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60"
},
  price: {
    type: Number,
    min: [0, "Price cannot be negative"]
  },
  location: String,
  country: String,
  reviews:[
    {
    type:Schema.Types.ObjectId,
    ref:"Review"
    }
  ]
});

//MONGOOSE MIDDLWARE RECIVES CONTROL WHEN A LISTING IS TRYING TO BE DELETED
listingSchema.post("findOneAndDelete",async(listing)=>{
  if(listing){
    await Review.deleteMany({_id:{$in:listing.reviews}});
  }
})


// Making a model from the schema
const Listing = mongoose.model("Listing", listingSchema);

// Exporting the model
module.exports = Listing;
