import apiClient from './apiClient';
import { objectToFormData } from '../utils';

const API_URL = '/records';
type Ifilters = {
    date?: string | { from?: string; to?: string };
    type?: number;
    userTypeId?: number;
    currency?: string;
    userId?: string;
    cardId?: number;
    phone?: string;
    name?: string;
    page?: number;
    limit?: number;
    search?: string;
};

export interface PaginatedResponse<T> {
    data: T[];
    total: number;
    page: number;
    totalPages: number;
}

const normalizeRecord = (record: any) => {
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
    return record;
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

export const getRecords = async (filters: Ifilters): Promise<PaginatedResponse<any>> => {
    const res = await apiClient.get(`${API_URL}`, { params: filters });

    // Handle both old format (array) and new format ({ data, total, page, totalPages })
    let records: any[];
    let total: number;
    let page: number;
    let totalPages: number;

    if (res.data && Array.isArray(res.data.data)) {
        records = res.data.data;
        total = res.data.total || records.length;
        page = res.data.page || 1;
        totalPages = res.data.totalPages || 1;
    } else if (Array.isArray(res.data)) {
        records = res.data;
        total = records.length;
        page = 1;
        totalPages = 1;
    } else {
        records = [];
        total = 0;
        page = 1;
        totalPages = 1;
    }

    records.forEach(normalizeRecord);

    return { data: records, total, page, totalPages };
};

export const getRecordById = async (id: string) => {
    const res = await apiClient.get(`${API_URL}/${id}`);
    if (res.data) {
        normalizeRecord(res.data);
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
