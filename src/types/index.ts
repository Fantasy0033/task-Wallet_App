export interface Transaction {
  id: string;
  type: 'Payment' | 'Credit';
  amount: number;
  transactionName: string;
  transactionDescription: string;
  date: string;
  pending: boolean;
  authorizedUser: string | null;
  icon: string;
  cashback: number | null;
}
