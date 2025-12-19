const Client = require("../models/Client");

// ADD CLIENT
const addClient = async (req, res) => {
  try {
    const { name, description, designation } = req.body;

    const client = new Client({
      name,
      description,
      designation,
      image: req.file.filename
    });

    await client.save();
    res.status(201).json({ success: true, client });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET CLIENTS
const getClients = async (req, res) => {
  try {
    const clients = await Client.find().sort({ createdAt: -1 });
    res.status(200).json(clients);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { addClient, getClients };
