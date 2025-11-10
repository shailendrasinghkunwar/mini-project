const express = require("express");
const app = express();
const port = 3000;
const mongoose = require("mongoose");
const Listing  = require("./models/listing.js");
const path = require("path");
const methodOverride = require("method-override");
const ejsmate = require("ejs-mate");

app.set("view engine","ejs");
app.set("views", path.join(__dirname,"views"));
app.use(express.urlencoded({extended: true}));
app.use(methodOverride("_method"));
app.engine('ejs', ejsmate);
app.use(express.static(path.join(__dirname,"/public")));

main().then(() => {
    console.log("connected to db")
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/wanderlust');
};


app.get("/",(req,res) =>{
    res.send("server is working")
});
//Index Route
app.get("/listings", async (req,res) =>{
 const allListing =  await Listing.find({});
 res.render("./listings/index.ejs",{allListing});
});
//New Route
app.get("/listings/new",(req,res) =>{
    res.render("./listings/new.ejs")
});
//Create Route
app.post("/listings", async (req,res) =>{
    let listing = new Listing( req.body.listing);
    await listing.save();
    res.redirect("/listings");
});
//Edit Route
app.get("/listings/:id/edit", async (req,res) =>{
    let {id} = req.params;
    const listing = await Listing.findById(id);
    res.render("./listings/edit.ejs",{listing});
});
//Show Route
app.get("/listings/:id", async (req,res) =>{
    try {
        let {id} = req.params;
        let listing = await Listing.findById(id);
        if(!listing) {
            req.flash("error", "Listing not found!");
            return res.redirect("/listings");
        }
        res.render("./listings/show.ejs",{listing});
    } catch(err) {
        console.log(err);
        req.flash("error", "Something went wrong!");
        res.redirect("/listings");
    }
});

//Update Route
app.put("/listings/:id", async (req,res) =>{
    let {id} =req.params;
    await Listing.findByIdAndUpdate(id, { ...req.body.listing });
    res.redirect(`/listings/${id}`);
});
//Delete Route
app.delete("/listings/:id", async (req,res) =>{
    let {id} =req.params;
    await Listing.findByIdAndDelete(id);
    res.redirect("/listings");
})

app.listen(port,() => {
    console.log(`server is working ${port}`)
}) 