const express = require("express");
const { isVerifedUser } = require("../middlewares/tokenverification");
const {addReview, getReviews, deleteReviews}= require("../controllers/reviewsController");
const router = express.Router();

router.route("/").post(addReview);
router.route("/").get(getReviews);
router.route("/:id").delete(isVerifedUser, deleteReviews);

module.exports=router;