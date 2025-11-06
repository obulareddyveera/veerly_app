import { create } from 'zustand';

interface AppState {
  username: string;
  setUsername: (name: string) => void;
  counter: number;
  increment: () => void;
  decrement: () => void;
}

const useStore = create<AppState>(set => ({
  username: 'Guest',
  setUsername: name => set({ username: name }),
  counter: 0,
  increment: () => set(state => ({ counter: state.counter + 1 })),
  decrement: () => set(state => ({ counter: state.counter - 1 })),
}));

export default useStore;
