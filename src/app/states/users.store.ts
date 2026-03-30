import { patchState, signalStore, withComputed, withHooks, withMethods, withState } from "@ngrx/signals";
import { addEntities, withEntities } from "@ngrx/signals/entities";
import { IEmployee } from "../interfaces/users/user.interface";
import { UserService } from "../services/users.service";
import { computed, inject } from "@angular/core";
import { pipe, switchMap, tap } from "rxjs";
import { rxMethod } from "@ngrx/signals/rxjs-interop";
import { tapResponse } from "@ngrx/operators";


type DataStatusType = {
    isLoading: boolean
    error: string | null
}

type PaginationFilterType = {
    currentPage: number
    pagesize: number
    filter: string
}

type SelectedEmployeeIdType = {
    selectEmployeeId: number | null
}

type StoreEmployeesStatus = PaginationFilterType & DataStatusType & SelectedEmployeeIdType;

const initialPaginationFilterState: StoreEmployeesStatus = {
    currentPage: 1,
    pagesize: 10,
    filter: '',
    isLoading: false,
    error: null,
    selectEmployeeId: null
}

export const UsersStore = signalStore(
    { providedIn: 'root' },
    withState(initialPaginationFilterState),
    withEntities<IEmployee>(),
    withMethods(store => {
        const userService = inject(UserService);
        return {
            loadEmployees: rxMethod<void> (
                pipe(
                    tap(() => patchState(store, { isLoading: true, error: null })),
                    switchMap(() => userService.getEmployees().pipe(
                        tapResponse({
                            next: (employees) => {
                                patchState(store, { isLoading: false, error: null } ,addEntities(employees));
                            },
                            error: (error: Error) => {
                                patchState(store, { isLoading: false, error: error.message });
                                console.error(error);
                            }
                        })
                    ))
                )
            ),
            getEmployeeById(id: number) {
                patchState(store, {selectEmployeeId: id})
            }
        }
    }),
    withComputed(({ entityMap, selectEmployeeId }) => ({
        selectedEmployeeById: computed(() => {
            return selectEmployeeId() !== null ? entityMap()[selectEmployeeId()!] : null;
        })
    })),
    withHooks({
        onInit(store) {
            store.loadEmployees();
            console.log('loaded employees');
        },
        onDestroy() {
            console.log('Destroying...');
        }
    })
);