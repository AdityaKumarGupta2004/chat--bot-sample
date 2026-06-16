const express = require('express');
const { searchKnowledgeBase } = require('../knowledge/base');

const router = express.Router();

const log = (level, sessionId, message) => {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] [${level}] [Session: ${sessionId}] ${message}`);
};

router.post('/chat', async (req, res) => {
  const { session_id: sessionId, message, use_rag: useRag } = req.body;

  log('INFO', sessionId || 'UNKNOWN', `Incoming request | Message: "${message}" | RAG: ${useRag}`);

  if (!sessionId || !message || !message.toString().trim()) {
    log('WARN', sessionId || 'UNKNOWN', 'Invalid request: missing session_id or message');
    return res.status(400).json({ error: 'session_id and message are required' });
  }

  try {
    const userInput = message.toString().trim();
    log('INFO', sessionId, `Processing message: "${userInput}"`);
    
    const response = searchKnowledgeBase(userInput);
    log('SUCCESS', sessionId, `Generated response | Length: ${response.length}`);
    
    return res.json({ response });
  } catch (error) {
    log('ERROR', sessionId, `Request failed: ${error?.message || error}`);
    return res.status(500).json({ error: 'Unable to process your request' });
  }
});

module.exports = router;
