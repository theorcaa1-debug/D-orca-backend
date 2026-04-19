const router = require('express').Router();
const { body } = require('express-validator');
const { submitContact } = require('../controllers/contactController');

const validate = [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Valid email required'),
  body('subject').trim().notEmpty().withMessage('Subject is required'),
  body('message').trim().isLength({ min: 10 }).withMessage('Message must be at least 10 characters'),
];

router.post('/', validate, submitContact);

module.exports = router;
