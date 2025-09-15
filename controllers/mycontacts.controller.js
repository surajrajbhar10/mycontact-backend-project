const asyncHandler = require("express-async-Handler")
const Contact = require("../models/contact.model")

const getContact = (async (req, res) => {
    const contacts = await Contact.find()
    res.status(200).json({
        message: "Get all contact",
        data: contacts
    })
})

const createContact = asyncHandler(async (req, res) => {
    console.log("the request body is", req.body)
    const { name, email, phone } = req.body
    if (!name || !email || !phone) {
        res.status(400);
        throw new Error("all field are mendotry")
    }
    const contact = await Contact.create({
        name,
        email,
        phone
    })
    res.status(201).json({
        message: "Get all contact",
        data: contact
    })
})

const getById = asyncHandler(async (req, res) => {
    const contact = await Contact.findById(req.params.id)
    if (!contact) {
        res.status(400);
        throw new Error("Contact not found");
    }
    res.status(200).json({ message: "get by id method", data: contact })
})

const updateById = asyncHandler(async (req, res) => {
    const contact = await Contact.findById(req.params.id)
    if (!contact) {
        res.status(404);
        throw new Error("Contact not found")
    }
    const updateContact = await Contact.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    )
    res.status(200).json({ message: "update for contact", updateContact })
})

const deleteById = asyncHandler(async (req, res) => {
    const contact = await Contact.findById(req.params.id)
    if (!contact) {
        res.status(400)
        throw new Error("contact not found")

    }
    await Contact.remove()
    res.status(200).json({ message: 'Delete contact for', contact })
})

module.exports = {
    getContact,
    createContact,
    getById,
    updateById,
    deleteById
}