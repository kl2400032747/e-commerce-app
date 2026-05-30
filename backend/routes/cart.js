const router = require('express').Router();
// Cart is managed client-side in localStorage, this is a placeholder for server-side sync
router.get('/', (req, res) => res.json({ success: true, message: 'Cart is managed client-side' }));
module.exports = router;
