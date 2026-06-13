import { GoogleGenAI } from "@google/genai";
import Event from "../models/eventSchema.js";
import { AiPlanner } from "../utility/aiPlanner.js";

export const planEvent = async (req, res) => {
  try {
    const { userInput } = req.body;
    if (!userInput) {
      return res.status(400).json({
        success: false,
        message: "Please provide all fields"
      })
    }

    const  event = await AiPlanner(userInput)
    const newEvent = await Event.create({
      userInput,
      venueName: event?.venueName,
      location: event?.location,
      estimatedCost: event?.estimatedCost,
      justification: event?.justification
    })
    return res.status(201).json({
      event: newEvent,
      success: true
    })

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    })
  }
}

export const getAllEvents = async (req, res) => {
  try {
    const events = await Event.find({}) ;
    return res.status(200).json({
      success : true ,
      events : events 
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    })
  }
}