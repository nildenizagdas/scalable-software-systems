const mongoose = require("mongoose")
const Quiz = require("../models/Quiz")
const User = require("../models/User")

const createQuiz = async (req, res) =>{
  const{title,description,Questionlist} =req.body

  
  
  try{
    
    quiz.save()
    // const newQuiz = await quiz.save()
    res.status(201).json(newQuiz)
    const user = await User.findOne({username: req.params.user_name})
    user.quizzes.push(quiz._id)
    user.save()
    
    
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
}
const getQuiz = async (req, res) => {
  const { quiz_id } = req.params;
  try {
    const quiz = await Quiz.findById({username: req.params.user_name});
    if (quiz == null) {  // Use '===' for equality check
      return res.status(404).json({ message: "Quiz not found" });
    }
    res.status(200).json(quiz);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

const quizzesFromUser = async (req, res) => {
  try {
    // Assuming you're fetching by username; adjust according to your User model
    const user = await User.findOne({username: req.params.user_name});
    if (user == null) {
      return res.status(404).json({ message: "User not found" }); 
    }
    res.status(200).json(user.quizzes); 
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getAllQuizes = async (req, res) => {
  try {
    const quizes = await Quiz.find()
    res.status(200).send(quizes)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

const deleteQuiz = async (req,res)=>{
  const { quiz_id,user_name} = req.params
  try{
    const user= await User.findOne(user_name)
    if(user==null){
      return res.status(404).json({ message: "User not found" });
    }
    const quiz = await User.findByIdAndRemove(quiz_id);
    res.json({message: "quiz was deleted"})
    if (!quiz) {
      return res.status(404).json({ message: "Quiz not found" });
    }
    user.quizzes.pull(id);  // Verwenden Sie pull, um die ID aus dem Array zu entfernen
    await user.save();  // Speichern Sie das aktualisierte Benutzerdokument

    res.json({ message: "Quiz was deleted" });

  }
  catch(error){
    res.status(500).json({ message: error.message });
  }
}

module.exports = { createQuiz, getQuiz, quizzesFromUser, getAllQuizes, deleteQuiz };
