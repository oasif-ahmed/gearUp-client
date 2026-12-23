'use client';

import { HugeiconsIcon } from '@hugeicons/react';
import {
  Store01Icon,
  DeliveryTruck01Icon,
  PackageIcon,
  MapsLocation01Icon,
  WarehouseIcon,
} from '@hugeicons/core-free-icons';
import PinCluster, { type ClusterPin } from '@/components/react-bits/PinCluster';

const pins: ClusterPin[] = [
  {
    id: 'studio-hub',
    title: 'GearUp Studio Hub',
    detail: 'Pickup point · Dhanmondi',
    color: '#D8956A',
    icon: <HugeiconsIcon icon={Store01Icon} size={19} />,
  },
  {
    id: 'dispatch',
    title: 'Same-Day Dispatch',
    detail: 'Doorstep delivery · Citywide',
    color: '#7FB59A',
    icon: <HugeiconsIcon icon={DeliveryTruck01Icon} size={19} />,
  },
  {
    id: 'creator-locker',
    title: 'Creator Locker',
    detail: 'Self-serve pickup · 24/7',
    color: '#96B7D9',
    icon: <HugeiconsIcon icon={PackageIcon} size={19} />,
  },
  {
    id: 'field-desk',
    title: 'On-Set Field Desk',
    detail: 'Delivery & setup · By booking',
    color: '#E7C27A',
    icon: <HugeiconsIcon icon={MapsLocation01Icon} size={19} />,
  },
  {
    id: 'returns-bay',
    title: 'Returns Bay',
    detail: 'Easy drop-off · Uttara',
    color: '#D8A3A8',
    icon: <HugeiconsIcon icon={WarehouseIcon} size={19} />,
  },
];

export default function PickupPinCluster() {
  return (
    <PinCluster
      pins={pins}
      defaultValue="studio-hub"
      ariaLabel="GearUp pickup and delivery points"
      surfaceColor="var(--card)"
      inkColor="var(--foreground)"
      className="pickup-pin-cluster"
    />
  );
}
