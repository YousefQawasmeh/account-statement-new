import apiClient from "./apiClient";

const API_URL = `/reports`;

export const getUsersWithMismatchedTotal = async (): Promise<any[]> => {
  const response = await apiClient.get(`${API_URL}/usersWithMismatchedTotal`);
  const data = await response.data;
  if (Array.isArray(data)) {
    data.forEach((user: any) => {
      user.balance = Number(user.balance ?? user.total ?? 0);
      user.total = user.balance;
      if (user.totalRecordsAmount !== undefined) {
        user.totalRecordsAmount = Number(user.totalRecordsAmount || 0);
      }
    });
  }
  return data;
};

export const getOverdueUsers = async (days: number): Promise<any> => {
  const response = await apiClient.get(`${API_URL}/overdueUsers/${days}`);
  const data = await response.data;
  if (Array.isArray(data)) {
    data.forEach((user: any) => {
      user.balance = Number(user.balance ?? user.total ?? 0);
      user.total = user.balance;
    });
  }
  return data;
};
