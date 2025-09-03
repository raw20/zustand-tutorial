import { create } from "zustand";

interface BearState {
  bears: number;
  increasePopulation: () => void;
  removeAllBears: () => void;
  updateBears: (newBears: number) => void;
}

interface PersonState {
  firstName: string;
  lastName: string;
  updateFirstName: (firstName: string) => void;
  updateLastName: (lastName: string) => void;
  removeFirstName: () => void;
}

export const useBearStore = create<BearState>((set) => ({
  bears: 0,
  increasePopulation: () =>
    set((state: { bears: number }) => ({ bears: state.bears + 1 })),
  removeAllBears: () => set({ bears: 0 }),
  updateBears: (newBears) => set({ bears: newBears }),
}));

export const usePersonStore = create<PersonState>((set) => ({
  firstName: "John",
  lastName: "Doe",
  updateFirstName: (firstName) => set({ firstName: firstName }),
  updateLastName: (lastName) => set({ lastName: lastName }),
  removeFirstName: () => set({ firstName: "" }),
}));
