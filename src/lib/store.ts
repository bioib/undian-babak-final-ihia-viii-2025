import {
  CategoryState,
  Category,
  CategoryAction,
  SerialNumberState,
  SerialNumberAction,
  Finalist,
  FinalistOrderStore,
} from '@/types';
import { create } from 'zustand';

export const useCategoryStore = create<CategoryState & CategoryAction>(
  (set) => ({
    category: Category.SPGDT,
    updateCategory: (newCategory) => set(() => ({ category: newCategory })),
  })
);

export const useSerialNumberStore = create<
  SerialNumberState & SerialNumberAction
>((set) => ({
  serialNumber: 1,
  setSerialNumber: (num) => set(() => ({ serialNumber: num })),
  increaseSerialNumber: () =>
    set((state) => ({
      serialNumber: state.serialNumber >= 10 ? 10 : state.serialNumber + 1,
    })),
  // TODO fix this
  decreaseSerialNumber: () =>
    set((state) => ({ serialNumber: state.serialNumber - 1 })),
}));

export const useFinalistOrderStore = create<FinalistOrderStore>((set) => ({
  finalists: [],
  finalistOrder: [],
  isRolling: false,
  updateFinalist: (newFinalists: Finalist[]) =>
    set(() => ({ finalists: newFinalists })),
  setIsRolling: (isRolling) => set(() => ({ isRolling })),
  addToOrder: (f) =>
    set((state) => ({ finalistOrder: [...state.finalistOrder, f] })),
  removeFromFinalists: (index) =>
    set((state) => ({
      finalists: state.finalists.filter((_, i) => i != index),
    })),
}));
