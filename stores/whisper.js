import {Whisper} from "../database.js";

const getAll = async () => await Whisper.find().populate('author', 'username');
const getById = id =>  Whisper.findById(id).populate('author', 'username');
const createNewWhisper = async(message, authorId) => {
    const whisper = await Whisper.create({message, author: authorId});
    await whisper.save();
    return whisper;
}

const updateById = async (id, newMessage) => {
    await Whisper.findOneAndUpdate({ _id: id }, {message: newMessage});
}

const deleteById = async (id) => {
    await Whisper.deleteOne({ _id: id });
}

export { getAll, getById, createNewWhisper, updateById, deleteById };
