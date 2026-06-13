import mongoose, { Schema } from "mongoose";

const eventSchema = new Schema({
  userInput : {
    type : String ,
    required : true 
  },
  venueName : {
    type : String ,
    required : true 
  },
  location : {
    type : String ,
  } ,
  estimatedCost : {
    type : String
  },
  justification : {
    type : String 
  }
},{timestamps : true })

const Event = await mongoose.model("Event",eventSchema) ;
export default Event 