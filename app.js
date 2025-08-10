const express=require("express");
const app=express();
const mongoose=require("mongoose");
const MONGO_URL="mongodb://127.0.0.1:27017/wanderlust";
const Listing=require("./models/listing.js");
const path=require("path");
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.urlencoded({extended:true}));
const methodOverride=require("method-override");
app.use(methodOverride("_method"));
const ejsMate=require("ejs-mate");
app.engine("ejs",ejsMate);
app.use(express.static(path.join(__dirname,"public")));
const wrapAsync=require("./utils/wrapAsync.js");
const ExpressError=require("./utils/ExpressError.js");
const Review=require("./models/review.js");
const {reviewSchema,listingSchema}=require("./models/schema.js");
const listings=require("./routes/listing.js");
const reviews=require("./routes/review.js");


//CONNECTING TO MONGO DB
main().then(()=>{
    console.log("connected to DB")
}).catch(err=>{
    console.log(err);
});
async function main(){
    await mongoose.connect(MONGO_URL);
}
app.listen(8080,()=>{
    console.log("THE SERVER IS WORKING");
})

//HOME ROUTE
app.get("/",(req,res)=>{
    res.send("THE ROOT IS WORKING");
})

app.use("/listings",listings);

app.use("/listings/:id/reviews",reviews);




//UNAVAILABLE ROUTE
app.use((req, res, next) => {
    
    next(new ExpressError(404, "Page Not Found"));
});

// ERROR HANDLER
app.use((err,req,res,next)=>{
    let {statusCode=500,message="Something went wrong"}=err;
    
    res.render("includes/error",{statusCode,message});
    
})
