import { Router } from 'express'
import authRouter from './auth/authController.js'
import usersRouter from './users/usersController.js'
import workoutsRouter from './workouts/workoutsController.js'
import chatRouter from './chat/chatController.js'
import sentryRouter from './sentry/sentryController.js'

const router = Router()

router.use('/', authRouter)
router.use('/', usersRouter)
router.use('/', workoutsRouter)
router.use('/', chatRouter)
router.use('/', sentryRouter)

export default router
