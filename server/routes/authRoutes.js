const express = require('express');
const router = express.Router();

const { register, login, recruiterDashboard, applicantDashboard } = require('../controllers/authController');
const { protect, authorize } = require('../middlewares/authMiddleware');

router.post('/register', register);
router.post('/login', login);
router.get('/recruiter-dashboard', protect, authorize('recruiter'), recruiterDashboard);
router.get('/applicant-dashboard', protect, authorize('jobApplicant'), applicantDashboard);

module.exports = router; 