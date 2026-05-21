import axios, { AxiosError, AxiosRequestConfig } from 'axios';
import { BaseQueryFn } from '@reduxjs/toolkit/query/react';
import { createApi } from '@reduxjs/toolkit/query/react';
import { getToken } from '@/services/storage';

const axiosInstance = axios.create({
  baseURL: 'https://example.com/api',
  timeout: 15000,
});

axiosInstance.interceptors.request.use(async (config) => {
  const token = await getToken();
  if (token) {
    config.headers = {
      ...((config.headers as Record<string, string>) || {}),
      Authorization: `Bearer ${token}`,
    } as any;
  }
  return config;
});

axiosInstance.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      // Handle unauthorized globally, if needed.
    }
    return Promise.reject(error);
  }
);

const axiosBaseQuery = (): BaseQueryFn<
  { url: string; method?: AxiosRequestConfig['method']; data?: any; params?: any },
  unknown,
  unknown
> =>
  async ({ url, method = 'GET', data, params }) => {
    try {
      const result = await axiosInstance({ url, method, data, params });
      return { data: result.data };
    } catch (axiosError) {
      const err = axiosError as AxiosError;
      return {
        error: {
          status: err.response?.status ?? 500,
          data: err.response?.data ?? err.message,
        },
      };
    }
  };

export const lmsApi = createApi({
  reducerPath: 'lmsApi',
  baseQuery: axiosBaseQuery(),
  endpoints: (builder) => ({
    fetchDashboard: builder.query<any, void>({ query: () => ({ url: '/dashboard' }) }),
    fetchModules: builder.query<any, void>({ query: () => ({ url: '/modules' }) }),
  }),
});

export const { useFetchDashboardQuery, useFetchModulesQuery } = lmsApi;
