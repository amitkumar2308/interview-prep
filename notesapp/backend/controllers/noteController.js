const Note = require("../models/Note");

// Create Note
exports.createNote = async (req, res) => {
  try {
    const note = await Note.create({
      title: req.body.title,
      content: req.body.content,
      file: req.file ? req.file.path : null,
      user: req.user._id
    });
    res.json(note);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get Notes (Search + Pagination)
exports.getNotes = async (req, res) => {
  try {
    const { page = 1, limit = 5, search = "" } = req.query;
    const query = { 
      user: req.user._id, 
      title: { $regex: search, $options: "i" }
    };

    const notes = await Note.find(query)
      .skip((page - 1) * limit)
      .limit(Number(limit));
    
    const total = await Note.countDocuments(query);
    
    res.json({ notes, total, page: Number(page), pages: Math.ceil(total / limit) });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Update Note
exports.updateNote = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);
    if (!note) return res.status(404).json({ message: "Note not found" });
    if (note.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: "Not authorized" });
    }

    note.title = req.body.title || note.title;
    note.content = req.body.content || note.content;
    if (req.file) note.file = req.file.path;
    await note.save();

    res.json(note);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Delete Note
exports.deleteNote = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);
    if (!note) return res.status(404).json({ message: "Note not found" });
    if (note.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: "Not authorized" });
    }
    await note.deleteOne();
    res.json({ message: "Note removed" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
