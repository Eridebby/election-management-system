import api from "..";
import { IGetTransactionParams, IGetTransactionResponse } from "./models/GetTransactionStats";
import { IGetTotalUsersParams, IGetTotalUsersResponse } from "./models/GetUserStats";
import { IGetTotalRevenueParams, IGetTotalRevenueResponse } from "./models/GetTotalRevenue";
import { IGetTotalDeliveryParams, IGetTotalDeliveryResponse } from "./models/GetTotalDelivery";
import { IGetUsersGrowthParams, IGetUsersGrowthResponse } from "./models/GetUserGrowth";
import { IGetOrderDistributionParams, IGetOrderDistributionResponse } from "./models/GetOrderDistribution";

const getTransaction = async (params: Partial<IGetTransactionParams> = {}) => {
  const url = `/transactions/dashboard/stats/`;

  try {
    const { data } = await api.get<IGetTransactionResponse >(url, {
      params,
    });
    return data;
  } catch (error) {
    throw error;
  }
};

const getTotalUsers = async (params: Partial<IGetTotalUsersParams> = {}) => {
  const url = `/users/dashboard/profile-stats/`;

  try {
    const { data } = await api.get<IGetTotalUsersResponse >(url, {
      params,
    });
    return data;
  } catch (error) {
    throw error;
  }
};

const getTotalRevenue = async (params: Partial<IGetTotalRevenueParams> = {}) => {
  const url = `/transactions/dashboard/membership/stats/`;

  try {
    const { data } = await api.get<IGetTotalRevenueResponse >(url, {
      params,
    });
    return data;
  } catch (error) {
    throw error;
  }
};

const getTotalDelivery = async (params: Partial<IGetTotalDeliveryParams> = {}) => {
  const url = `/delivery/dashboard/total-deliveries/stats/`;

  try {
    const { data } = await api.get<IGetTotalDeliveryResponse >(url, {
      params,
    });
    return data;
  } catch (error) {
    throw error;
  }
};


const getOrderDistribution = async (params: Partial<IGetOrderDistributionParams> = {}) => {
  const url = `/delivery/dashboard/order/stats/`;

  try {
    const { data } = await api.get<IGetOrderDistributionResponse >(url, {
      params,
    });
    return data;
  } catch (error) {
    throw error;
  }
};


const getUsersGrowth = async (params: Partial<IGetUsersGrowthParams> = {}) => {
  const url = `/users/dashboard/user-growth/`;

  try {
    const { data } = await api.get<IGetUsersGrowthResponse >(url, {
      params,
    });
    return data;
  } catch (error) {
    throw error;
  }
};


export default {
  getTransaction,
  getTotalUsers,
  getTotalRevenue,
  getTotalDelivery,
  getOrderDistribution,
  getUsersGrowth,
};
