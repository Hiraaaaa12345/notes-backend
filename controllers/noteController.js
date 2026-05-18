import Note from "../models/noteModel.js";


// GET NOTES
const getNotes = async (req, res) => {
  const notes = await Note.find();

  res.json(notes);
};


// ADD NOTE
const addNote = async (req, res) => {
  const { text } = req.body;

  const note = await Note.create({
    text,
  });

  res.status(201).json(note);
};


// DELETE NOTE
const deleteNote = async (req, res) => {
  await Note.findByIdAndDelete(req.params.id);

  res.json({ message: "Note deleted" });
};

export { getNotes, addNote, deleteNote };