// api/create-web-call.js
export default async function handler(req, res) {
  // Проверка метода (разрешаем только POST)
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // Берем ключи из настроек Vercel (покажем, как добавить позже)
  const YOUR_API_KEY = process.env.RETELL_API_KEY; 
  const AGENT_ID = process.env.RETELL_AGENT_ID;

  if (!YOUR_API_KEY || !AGENT_ID) {
      return res.status(500).json({ error: 'API Keys are missing on server' });
  }

  try {
    const response = await fetch('https://api.retellai.com/v2/create-web-call', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${YOUR_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        agent_id: AGENT_ID,
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      throw new Error(`Retell API Error: ${errorData}`);
    }

    const data = await response.json();
    res.status(200).json({ access_token: data.access_token });
    
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to create web call' });
  }
}
{
  "name": "nexacall-demo",
  "version": "1.0.0",
  "type": "module"
}