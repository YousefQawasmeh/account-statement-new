import apiClient from './apiClient';
import { objectToFormData } from '../utils';

const API_URL = '/records';
type Ifilters = {
    date?: string;
    type?: number;
    userId?: string;
    cardId?: number;
    phone?: string;
    name?: string;
};

export const createNewRecord = async (newRecord: any) => {
    if (newRecord && newRecord.amount !== undefined) {
        newRecord.amount = Number(newRecord.amount);
    }
    const res = await apiClient.post(`${API_URL}`, objectToFormData(newRecord), {
        headers: {
            'Content-Type': 'multipart/form-data',
        },
    });
    return res;
};

export const getRecords = async (filters: Ifilters) => {
    const res = await apiClient.get(`${API_URL}`, { params: filters });
    if (Array.isArray(res.data)) {
        res.data.forEach((record: any) => {
            record.amount = Number(record.amount || 0);
            if (record.user) {
                record.user.balance = Number(record.user.balance ?? record.user.total ?? 0);
                record.user.total = record.user.balance;
            }
            if (Array.isArray(record.checks)) {
                record.checks.forEach((check: any) => {
                    check.amount = Number(check.amount || 0);
                });
            }
        });
    }
    return res;
};

export const getRecordById = async (id: string) => {
    const res = await apiClient.get(`${API_URL}/${id}`);
    if (res.data) {
        res.data.amount = Number(res.data.amount || 0);
        if (res.data.user) {
            res.data.user.balance = Number(res.data.user.balance ?? res.data.user.total ?? 0);
            res.data.user.total = res.data.user.balance;
        }
        if (Array.isArray(res.data.checks)) {
            res.data.checks.forEach((check: any) => {
                check.amount = Number(check.amount || 0);
            });
        }
    }
    return res;
};

export const deleteRecordById = async ({ id, notes }: { id: string; notes: string }) => {
    const res = await apiClient.delete(`${API_URL}/${id}`, { data: { notes } });
    return res;
};

export const updateRecordById = async (id: string, newRecord: any) => {
    if (newRecord && newRecord.amount !== undefined) {
        newRecord.amount = Number(newRecord.amount);
    }
    const res = await apiClient.put(`${API_URL}/${id}`, newRecord);
    return res;
};

export default {
    createNewRecord,
    getRecords,
    getRecordById,
    deleteRecordById,
    updateRecordById
};
