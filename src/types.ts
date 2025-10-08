export enum Category {
  ALKES = 'ALKES',
  GERMAS = 'GERMAS',
  MPK = 'MPK',
  SPGDT = 'SPGDT',
  TIK = 'TIK',
}

export type Finalist = {
  title: string;
  innovator: string;
  category: string;
  province: string;
  city: string;
  serialNumber: number;
};

export type CategoryState = {
  category: Category;
};

export type CategoryAction = {
  updateCategory: (categoryName: CategoryState['category']) => void;
};

export type SerialNumberState = {
  serialNumber: number;
};

export type SerialNumberAction = {
  setSerialNumber: (num: number) => void;
  increaseSerialNumber: () => void;
  decreaseSerialNumber: () => void;
};

export type FinalistOrderState = {
  finalists: Finalist[];
  finalistOrder: Finalist[];
  isRolling: boolean;
};

export type FinalistOrderAction = {
  updateFinalist: (f: Finalist[]) => void;
  setIsRolling: (r: boolean) => void;
  addToOrder: (f: Finalist) => void;
  removeFromFinalists: (index: number) => void;
};

export type FinalistOrderStore = FinalistOrderState & FinalistOrderAction;
export type SerialNumberStore = SerialNumberState & SerialNumberAction;
