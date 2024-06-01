const mongoose = require("mongoose")
const Quiz = require("../models/Quiz")
const User =require("../models/User")

const createQuiz = async (req, res) =>{
    const{title,description,Questionlist} =req.body
    const quiz=new Quiz({title,description,Questionlist})
    try{
        const newQuiz = await quiz.save()
        res.status(201).json(newQuiz)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }


}
const getQuiz = async (req, res) => {
    const { quiz_id } = req.params;

    try {
        const quiz = await Quiz.findById(quiz_id);
        if (quiz === null) {  // Use '===' for equality check
            return res.status(404).json({ message: "Quiz not found" });
        }
        res.status(200).json(quiz);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}


const QuizzesFromUser = async (req, res) => {
    try {
        // Ensure 'user' is declared properly; using 'const' or 'let' is recommended.
        const user = await User.findById(req.params.id);
        // Check if the user exists; if not, return a 404 error.
        if (user == null) {
            return res.status(404).json({ message: "User not found" }); // Changed message to "User not found"
        }
        // Send the question list of the user.
        res.status(200).json(user.questionList); // Ensure the property name is correct, here assumed as 'questionList'
    } catch (error) {
        // Handle any errors that occur during the try block.
        res.status(500).json({ message: error.message });
    }
};


const getallQuizes = async (req, res) => {
    try {
      const quizes = await Quiz.find()
      res.status(200).send(quizes)
    } catch (error) {
      res.status(500).json({ message: error.message })
    }
  }
  const deleteQuiz = async (req,res)=>{
    const { id,userID} = req.params
    try{
        const user= await User.findById(userID)
        if(user=null){
            return res.status(404).json({ message: "User not found" });
        }
        const quiz = await User.findByIdAndRemove(id);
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

