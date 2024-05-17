const { Router } = require('express')
const Quiz = require('../../models/Quiz')

const router = Router()

router.get('/', async (req, res) => {
    try {
        const quiz = await Quiz.find()
        if (!quiz) throw new Error('No Quiz found')
        res.status(200).json(quiz)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
})

router.post('/', async (req, res) => {
    const newQuiz = new Quiz(req.body)
    try {
        const quiz = await newQuiz.save()
        if (!quiz) throw new Error('Something went wrong saving the Quiz')
        res.status(200).json(quiz)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
})

router.delete('/:id', async (req, res) => {
    const { id } = req.params
    try {
        const removed = await Quiz.findByIdAndDelete(id)
        if (!removed) throw Error('Something went wrong ')
        res.status(200).json(removed)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
})

module.exports = router