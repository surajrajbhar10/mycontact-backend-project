const express = require('express');
const router = express.Router();
// const {getContact,} = require("../controllers/ ");
const { getContact, createContact, getById, updateById, deleteById } = require('../controllers/mycontacts.controller');

router.get("/", getContact)
router.post("/", createContact)
router.get('/:id', getById)
router.patch("/:id", updateById)
router.delete("/:id", deleteById)


module.exports = router