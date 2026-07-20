exports.handler = async (event) => {
  let payload = {};

  try {
    payload = typeof event.body === 'string' ? JSON.parse(event.body) : event.body || {};
  } catch (error) {
    payload = {};
  }

  const name = payload.name || 'there';

  return {
    statusCode: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Headers': 'Content-Type,Authorization',
      'Access-Control-Allow-Methods': 'OPTIONS,POST'
    },
    body: JSON.stringify({
      message: `Hello ${name}`,
      input: payload
    })
  };
};
