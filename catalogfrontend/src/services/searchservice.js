
import axios from 'axios';

const api = axios.create({
    baseURL: '/api',
});

export const searchProducts = async ({q, category,page,size,signal,
}) => {
    try {
    const response = await api.get('/products/search', {
        params: {
        q,category,
        page, size,},
        signal,
    });

    return response.data;
    } catch (error) {

        // Request cancelled
        if (axios.isCancel(error) || error.code === 'ERR_CANCELED') {
            throw error;
        }

        // Server responded with an error
        if (error.response) {
            const status = error.response.status;
            const message = error.response.data?.message;

            switch (status) {
                case 400:
                    throw new Error(
                        message || 'Invalid search request. Please check your inputs.'
                    );
                default:
                    throw new Error(
                        `Something went wrong, Try again...`
                    );
            }
        }

        if (error.request) {
            throw new Error('Unable to connect to the server. Please check your connection.');
        }

        // Other unexpected errors
        throw new Error(error.message || 'Something went wrong.');
    }
};
