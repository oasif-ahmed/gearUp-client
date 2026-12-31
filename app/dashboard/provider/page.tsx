import React from "react";
import {
  getCategories,
  getMyProviderGearItems,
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
  const [categories, gearItems, currentUser, rentalOrders] = await Promise.all([
    getCategories(),
    getMyProviderGearItems(),
    getMe(),
    getProviderRentalOrders(),
  ]);

  const currentUserId = currentUser?.id;
  if (!currentUserId) {
    return <div>Please log in to access your provider dashboard.</div>;
  }

  return (
    <div>
      <ProviderDashboard
        categories={categories}
        gearItems={gearItems}
        currentUserId={currentUserId}
        rentalOrders={rentalOrders}
      />
    </div>
  );
};

export default ProviderAsyncPage;
 