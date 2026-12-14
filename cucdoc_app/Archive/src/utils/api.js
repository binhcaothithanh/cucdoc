import axios from 'axios';
import { getToken } from './asyncStorageHelpers';

const BASE_URL =
    process.env.EXPO_PUBLIC_API_URL ||
    process.env.EXPO_PUBLIC_HOST ||
    '';

if (!BASE_URL) {
    console.warn(
        '[API] EXPO_PUBLIC_API_URL is not configured. Add it to your local .env file.'
    );
}

let store;

export const injectStore = (reduxStore) => {
    store = reduxStore;
};

const createClient = (authenticated = false) => {
    const client = axios.create({
        baseURL: BASE_URL,
        timeout: 30000,
        headers: {
            Accept: 'application/json',
        },
    });

    if (authenticated) {
        client.interceptors.request.use(async (config) => {
            let token = store?.getState()?.auth?.token;

            if (!token) {
                token = await getToken();
            }

            if (token) {
                config.headers = config.headers || {};
                config.headers.Authorization = `Bearer ${token}`;
            }

            return config;
        });
    }

    // Keep the existing API contract: callers receive the JSON body directly.
    client.interceptors.response.use(
        (response) => response.data,
        (error) => Promise.reject(error)
    );

    return client;
};

export const instance = createClient(false);
export const authInstance = createClient(true);
