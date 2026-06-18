import { Router, Request, Response } from 'express'
import { body, validationResult } from 'express-validator'
import { Enquiry } from '../models/Enquiry'

const router = Router()

// Validation rules
const enquiryValidation = [
  body('name')
    .trim()
    .notEmpty().withMessage('Name is required')
    .isLength({ min: 2 }).withMessage('Name must be at least 2 characters')
    .matches(/^[a-zA-Z\s]+$/).withMessage('Name can only contain letters'),
  
  body('email')
    .trim()
    .notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Please enter a valid email'),
  
  body('phone')
    .trim()
    .notEmpty().withMessage('Phone number is required')
    .matches(/^(\+91)?[6-9]\d{9}$/).withMessage('Please enter a valid Indian phone number'),
  
  body('age')
    .notEmpty().withMessage('Age is required')
    .isInt({ min: 8, max: 14 }).withMessage('Age must be between 8 and 14'),
]

// POST /api/enquiry
router.post('/', enquiryValidation, async (req: Request, res: Response): Promise<any> => {
  // Check validation
  const errors = validationResult(req)
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array().map(e => ({ field: e.type === 'field' ? e.path : '', message: e.msg }))
    })
  }

  try {
    const { name, email, phone, age } = req.body

    // Check for duplicate email
    const existing = await Enquiry.findOne({ email: email.toLowerCase() })
    if (existing) {
      return res.status(409).json({
        success: false,
        message: 'This email is already registered. We\'ll contact you soon!'
      })
    }

    const enquiry = new Enquiry({ name, email, phone, age })
    await enquiry.save()

    return res.status(201).json({
      success: true,
      message: `🎉 Welcome ${name}! Your spot has been reserved. Check ${email} for confirmation details.`,
      data: {
        id: enquiry._id,
        name: enquiry.name,
        workshopId: enquiry.workshopId,
        startDate: '15 July 2026'
      }
    })
  } catch (error) {
    console.error('Enquiry error:', error)
    return res.status(500).json({
      success: false,
      message: 'Something went wrong. Please try again.'
    })
  }
})

// GET /api/enquiry — for admin check (optional)
router.get('/count', async (_req: Request, res: Response) => {
  const count = await Enquiry.countDocuments()
  res.json({ success: true, totalEnquiries: count })
})

export default router
