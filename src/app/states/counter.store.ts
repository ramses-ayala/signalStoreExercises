import { computed } from "@angular/core";
import { patchState, signalStore, withComputed, withMethods, withState } from "@ngrx/signals";

type CounterState = {
    counter: number,
    history: number[]
}

const initialState: CounterState = {
    counter: 0,
    history: []
}

export const counterStore = signalStore(
    { providedIn: 'root' },
    withState(initialState),
    withComputed(({ counter }) => ({
        isCounterZero: computed(() => counter() === 0)
    })),
    withMethods(store => ({
        increment(): void {
            patchState(store, (state) => ({
                counter: state.counter + 1,
                history: [...state.history, state.counter].slice(-5)
            }))
        },
        decrement(): void {
            patchState(store, (state) => ({
                counter: state.counter - 1,
                history: [...state.history, state.counter].slice(-5)
            }))
        },
        reset(): void {
            patchState(store, { counter: 0, history: [] })
        }
    }))
);

/* const BOOK_SEARCH_STATE = new InjectionToken<CounterState>(
    'CounterState',
    { factory: () => initialState }
);

const BookSearchStore = signalStore(
    withState(() => inject(BOOK_SEARCH_STATE))
) */