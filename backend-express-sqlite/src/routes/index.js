const express = require(`express`);
const router = express.Router();
const {all, run, del} = require(`../models/index`);

router.get(`/`, all);
router.post(`/`, run); 
router.delete(`/:id`, del); 

module.exports = router;