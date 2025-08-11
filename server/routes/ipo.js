import express from 'express';
import { supabase } from '../config/supabase.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// Get all IPOs
router.get('/', async (req, res) => {
  try {
    const { data: ipos, error } = await supabase
      .from('ipos')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      return res.status(500).json({ error: 'Failed to fetch IPOs' });
    }

    res.json(ipos);
  } catch (error) {
    console.error('Fetch IPOs error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get single IPO
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const { data: ipo, error } = await supabase
      .from('ipos')
      .select('*')
      .eq('id', id)
      .single();

    if (error || !ipo) {
      return res.status(404).json({ error: 'IPO not found' });
    }

    res.json(ipo);
  } catch (error) {
    console.error('Fetch IPO error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Subscribe to IPO (requires authentication)
router.post('/:id/subscribe', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const { userId } = req.user;

    // Check if already subscribed
    const { data: existing } = await supabase
      .from('ipo_subscriptions')
      .select('id')
      .eq('user_id', userId)
      .eq('ipo_id', id)
      .single();

    if (existing) {
      return res.status(400).json({ error: 'Already subscribed to this IPO' });
    }

    const { error } = await supabase
      .from('ipo_subscriptions')
      .insert([
        {
          user_id: userId,
          ipo_id: id
        }
      ]);

    if (error) {
      return res.status(500).json({ error: 'Failed to subscribe to IPO' });
    }

    res.json({ message: 'Successfully subscribed to IPO' });
  } catch (error) {
    console.error('Subscribe IPO error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;