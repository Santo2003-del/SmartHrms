const crypto = require('crypto');
const sendEmail = require('../utils/sendEmail');
const Ticket = require('../models/Ticket');

const ALLOWED_TICKET_STATUSES = ['Open', 'In Progress', 'Resolved', 'Closed'];

exports.raiseTicket = async (req, res) => {
    try {
        const { companyName, contactPerson, email, issueType, description } = req.body || {};
        if (!companyName || !contactPerson || !email || !issueType || !description) {
            return res.status(400).json({ success: false, message: 'All support ticket fields are required.' });
        }

        // Generate unpredictable Ticket ID
        const ticketId = `#TK-${crypto.randomInt(100000, 999999)}`;

        // Save to DB
        const ticket = await Ticket.create({
            ticketId,
            companyName: String(companyName).trim().slice(0, 150),
            contactPerson: String(contactPerson).trim().slice(0, 120),
            email: String(email).trim().toLowerCase().slice(0, 150),
            issueType: String(issueType).trim().slice(0, 80),
            description: String(description).trim().slice(0, 3000),
            status: 'Open'
        });

        // Prepare Email Content
        const message = `
      New Support Ticket Raised
      -------------------------
      Ticket ID: ${ticketId}
      
      Organization: ${ticket.companyName}
      Contact Person: ${ticket.contactPerson}
      Registered Email: ${ticket.email}
      
      Issue Category: ${ticket.issueType}
      
      Description:
      ${ticket.description}
      
      -------------------------
      Please resolve this within 24-48 hours.
    `;

        // Send Email to Support Team
        try {
            await sendEmail({
                email: process.env.SUPPORT_EMAIL || 'reportsinsider@gmail.com',
                subject: `[Support] New Ticket ${ticketId} - ${ticket.issueType}`,
                message
            });
        } catch (emailError) {
            console.error("Failed to send email notification:", emailError);
            // Continue, as ticket is saved
        }

        res.status(200).json({
            success: true,
            message: 'Ticket raised successfully',
            ticketId
        });

    } catch (error) {
        console.error("Support Ticket Error:", error);
        res.status(500).json({ success: false, message: 'Server Error. Please try again later.' });
    }
};

exports.getAllTickets = async (req, res) => {
    try {
        const tickets = await Ticket.find().sort({ createdAt: -1 }).limit(200).lean();
        res.status(200).json(tickets);
    } catch (error) {
        console.error("Get Tickets Error:", error);
        res.status(500).json({ message: 'Server Error' });
    }
};

exports.updateTicketStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body || {};

        if (!ALLOWED_TICKET_STATUSES.includes(status)) {
            return res.status(400).json({ message: 'Invalid status value' });
        }

        const ticket = await Ticket.findByIdAndUpdate(
            id,
            { status },
            { new: true, runValidators: true }
        );
        if (!ticket) return res.status(404).json({ message: "Ticket not found" });

        res.status(200).json({ success: true, message: "Status updated", ticket });
    } catch (error) {
        console.error("Update Ticket Error:", error);
        res.status(500).json({ message: 'Server Error' });
    }
};
