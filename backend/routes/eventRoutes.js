import express from 'express' ;
import { getAllEvents, planEvent } from '../controller/eventController.js';

const router = express.Router() ;


router.route("/").post(planEvent).get(getAllEvents)

export default router