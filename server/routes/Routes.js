const { Router } = require('express')
const Quiz = require('../models/Quiz')

const router = Router()

// USER ROUTES
router.post('/createUser', async (req, res) => {
  const { user_name } = req.body
  try {
    const user = user_name // await Quiz.findById(user_name)
    if (!user) throw new Error('No Quiz found')
    res.status(200).json(user)
  } catch {error => res.status(500).json({ message: error.message})}
})

router.get('/:user_name', async (req, res) => {
  const { user_name } = req.params
  try {
    // const user = await User.findById(user_name)
    const user = await Quiz.find() //FIXME - this is just a placeholder

    if (!user) throw new Error('No Quiz found')
    res.status(200).json(user)
  } catch {error => res.status(500).json({ message: error.message})}
})

// QUIZ ROUTES
router.post('/:user_name/createQuiz', async (req, res) => {
  const { user_name } = req.params
  const newQuiz = new Quiz(req.body)
  try {
    const quiz = await newQuiz.save()
    if (!quiz) throw new Error('Something went wrong saving the Quiz')
    res.status(200).json(quiz)
  } catch {error => res.status(500).json({ message: error.message})}
})

router.get('/:user_name/:quiz_id', async (req, res) => {
  const { user_name, quiz_id } = req.params
  try {
    const quiz = await Quiz.findById(quiz_id)
    if (!quiz) throw new Error('No Quiz found')
    res.status(200).json(quiz)
    } catch {error => res.status(500).json({ message: error.message})}
})

router.delete('/:user_name/:quiz_id', async (req, res) => {
  const { user_name, quiz_id } = req.params
  try {
    const removed = await Quiz.findByIdAndDelete(quiz_id)
    if (!removed) throw Error('Something went wrong ')
    res.status(200).json(removed)
  } catch {error => res.status(500).json({ message: error.message})}
})

module.exports = router