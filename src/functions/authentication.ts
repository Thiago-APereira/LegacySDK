import axios from 'axios'
import Token from '../Types/Token';
import Config from '../Types/Config';

export default async function authenticate(payload: Config): Promise<Token> {

  const config = {
    method: 'POST',
    maxBodyLength: Infinity,
    url: `${payload.baseURL}/oauth/v1/token`,
    headers: {
      Authorization: `Basic ${Buffer.from(`${payload.CLIENT_ID}:${payload.CLIENT_SECRET}`).toString('base64')}`
    },
    data: {
      "grant_type": "client_credentials",
      "scope": "integration"
    }
  }
  const response = await axios.request(config);
  return response.data;
}
