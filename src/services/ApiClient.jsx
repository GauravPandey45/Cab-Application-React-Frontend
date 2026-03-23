import axios from 'axios';
import config from './config';

const ApiClient = axios.create({
    baseURL: config.BASE_URI
});

export default ApiClient;