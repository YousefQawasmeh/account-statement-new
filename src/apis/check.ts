import apiClient from './apiClient';

const API_URL = '/checks';

export const getChecks = async () => {
    const res = await apiClient.get(`${API_URL}`);
    if (Array.isArray(res.data)) {
        res.data.forEach((check: any) => {
            check.amount = Number(check.amount || 0);
        });
    }
    return res;
}

export const getAvailableChecks = async () => {
    const res = await apiClient.get(`${API_URL}?available=true`);
    if (Array.isArray(res.data)) {
        res.data.forEach((check: any) => {
            check.amount = Number(check.amount || 0);
        });
    }
    return res;
}

export const createNewCheck = async (newCheck: any) => {
    if (newCheck && newCheck.amount !== undefined) {
        newCheck.amount = Number(newCheck.amount);
    }
    const res = await apiClient.post(`${API_URL}`, newCheck);
    return res;
}

export const updateCheckById = async (id: string, newCheck: any) => {
    if (newCheck && newCheck.amount !== undefined) {
        newCheck.amount = Number(newCheck.amount);
    }
    const res = await apiClient.put(`${API_URL}/${id}`, newCheck);
    return res;
}

export const deleteCheckById = async (id: string) => {
    const res = await apiClient.delete(`${API_URL}/${id}`);
    return res;
}

export default {
    getChecks,
    getAvailableChecks,
    createNewCheck,
    updateCheckById,
    deleteCheckById
};
