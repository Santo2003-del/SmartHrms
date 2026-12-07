const express = require('express');
const router = express.Router();
const { raiseTicket, getAllTickets, updateTicketStatus } = require('../controllers/supportController');
const { protect, superAdminOnly } = require('../middleware/authMiddleware');

router.post('/ticket', raiseTicket);
router.get('/all', protect, superAdminOnly, getAllTickets);
router.put('/:id/status', protect, superAdminOnly, updateTicketStatus);

module.exports = router;
