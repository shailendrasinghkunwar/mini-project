const mongoose = require("mongoose");
const Schema  = mongoose.Schema;
const listingschema = new Schema({
    title:{
        type:String,
        require:true
    },
    description:{
        type:String
    },
    image: {
        filename: {
            type: String
        },
        url: {
            type: String
        },
    },
    price:{
        type:Number

    },
    location:{
        type:String

    },
    country:{
         type:String

    }
});
const Listing =  mongoose.model("Listing",listingschema);
module.exports = Listing;