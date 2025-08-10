const express=require("express");
const mongoose=require("mongoose");
const router=express.Router({mergeParams:true});
const wrapAsync=require("../utils/wrapAsync.js");
const ExpressError=require("../utils/ExpressError.js");
const {reviewSchema,listingSchema}=require("../models/schema.js");
const Review=require("../models/review.js");
const Listing = require("../models/listing.js");

//REVIEW BACKEND VALIDATION
const validateReview=(req,res,next)=>{
    
    let {error}=reviewSchema.validate(req.body);
    if(error){
        let erMsg=error.details.map((el)=>el.message).join(",");
        throw new ExpressError(400,erMsg);

    }
    else{
        next();
    }
}

//POST REVIEW
router.post("/",validateReview,wrapAsync(async(req,res)=>{
    if(!req.params) throw new ExpressError(400,"Invalid Listing ID");
    let {id}=req.params;
    const { rating, comment } = req.body.review || {};
    const newReview = new Review({
    rating: Number(rating),
    comment
    });
    await newReview.save();
    let listing=await Listing.findById(id);
    listing.reviews.push(newReview);
    await listing.save();
    console.log(newReview);
    res.redirect(`/listings/${id}`);

}))


//DELETE REVIEWS
router.delete("/:reviewId",wrapAsync(async(req,res)=>{
    let {id,reviewId}=req.params;
    await Listing.findByIdAndUpdate(id,{$pull:{reviews:reviewId}});
    await Review.findByIdAndDelete(reviewId);
    
    res.redirect(`/listings/${id}`);

}))


module.exports=router;