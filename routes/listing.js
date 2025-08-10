const express=require("express");
const router=express.Router();
const wrapAsync=require("../utils/wrapAsync.js");
const ExpressError=require("../utils/ExpressError.js");
const {reviewSchema,listingSchema}=require("../models/schema.js");
const Listing=require("../models/listing.js");
const mongoose=require("mongoose");
const Review=require("../models/review.js");


const validateListing=(req,res,next)=>{
    
    let {error}=listingSchema.validate(req.body);
    if(error){
        let erMsg=error.details.map((el)=>el.message).join(",");
        throw new ExpressError(400,erMsg);

    }
    else{
        next();
    }
}


//INDEX ROUTE 
router.get("/",wrapAsync(async(req,res)=>{
    
    const allListings= await Listing.find({});
    res.render("./Listings/index.ejs",{allListings})

}))


//  LOAD FORM
router.get("/new",(req,res)=>{
    res.render("./Listings/new.ejs");
})

//PUT EDIT  REQUEST
router.put("/:id",validateListing,wrapAsync(async(req,res)=>{
    let{id}=req.params;
    await Listing.findByIdAndUpdate(id,{...req.body.listing});
    res.redirect("/listings");
}))

//POST FORM
router.post("/", validateListing, wrapAsync(async (req, res) => {
  if (!req.body.listing.image || req.body.listing.image.trim() === "") {
    delete req.body.listing.image; // removes field so Mongoose uses default
  }
  const newListing = new Listing(req.body.listing);
  await newListing.save();
  res.redirect("/listings");
}));


//EDIT FORM ROUTE
router.get("/:id/edit",wrapAsync(async(req,res)=>{
     

    let{id}=req.params;
    const listing=await Listing.findById(id);
    res.render("./Listings/edit.ejs",{listing}); 
}))


//DELETE LISTING ROUTE-SENDS CONTROL TO MONGOOSE MIDDLEWARE
router.delete("/:id",wrapAsync(async(req,res)=>{
    let {id}=req.params;
    let deletedListing=await Listing.findByIdAndDelete(id);
    
    res.redirect("/listings");  
}))


//SHOW ROUTE
router.get("/:id", wrapAsync(async (req, res) => {
  const { id } = req.params;

  if (!id) throw new ExpressError(400, "Invalid Listing ID");
  if (!mongoose.isValidObjectId(id)) throw new ExpressError(404, "Page Not Found");

  const listing = await Listing.findById(id).populate("reviews");

  if (!listing) {
    throw new ExpressError(404, "Listing not found");
  }

  res.render("./Listings/show.ejs", { listing });
}));



module.exports=router;