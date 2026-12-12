import {
  homeOutline,
  walletOutline,
  swapHorizontalOutline,
  receiptOutline,
  cardOutline,
  cashOutline,
  personCircleOutline,
  ellipsisHorizontalOutline,
} from 'ionicons/icons';

export interface NavigationItem {
  label: string;
  mobileLabel?: string;
  path: string;
  icon: string;
  desktopOnly?: boolean;
  mobileOnly?: boolean;
  exact?: boolean;
}

export const BANKING_NAVIGATION: readonly NavigationItem[] = [
  {
    label: 'Overview',
    mobileLabel: 'Home',
    path: '/dashboard',
    icon: homeOutline,
  },
  {
    label: 'Accounts',
    path: '/accounts',
    icon: walletOutline,
  },
  {
    label: 'Transfers',
    mobileLabel: 'Send',
    path: '/transfers',
    icon: swapHorizontalOutline,
  },
  {
    label: 'Transactions',
    mobileLabel: 'Activity',
    path: '/transactions',
    icon: receiptOutline,
  },
  {
    label: 'Cards',
    path: '/more/cards',
    icon: cardOutline,
    desktopOnly: true,
  },
  {
    label: 'Payments',
    path: '/more/payments',
    icon: cashOutline,
    desktopOnly: true,
  },
  {
    label: 'Profile',
    path: '/more/profile',
    icon: personCircleOutline,
    desktopOnly: true,
  },
  {
    label: 'More',
    path: '/more',
    icon: ellipsisHorizontalOutline,
    mobileOnly: true,
    exact: false,
  },
];
