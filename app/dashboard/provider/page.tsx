import React from "react";
import {
  getCategories,
  getMyProviderGearItems,
  getMyProviderShop,
  getProviderRentalOrders,
} from "@/services/provider.service";
import { getMe } from "@/services/getMe";
import ProviderDashboard from "./ProviderDashboard-aligned";

export interface Category {
  id: string;
  name: string;
  description: string;
  image: string;
  createdAt: Date;
  updatedAt: Date;
}

const ProviderAsyncPage = async () => {
  const [categories, gearItems, currentUser, rentalOrders, shop] = await Promise.all([
    getCategories(),
    getMyProviderGearItems(),
    getMe(),
    getProviderRentalOrders(),
    getMyProviderShop(),
  ]);

  const currentUserId = currentUser?.id;
  if (!currentUserId) {
    return <div>Please log in to access your provider dashboard.</div>;
  }

  return (
    <ProviderDashboard
      categories={categories}
      gearItems={gearItems}
      currentUserId={currentUserId}
      rentalOrders={rentalOrders}
      shop={shop}
    />
  );
};

export default ProviderAsyncPage;
