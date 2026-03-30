import { Component, inject } from "@angular/core";
import { UsersStore } from "../../states/users.store";

@Component({
    selector: 'users-list',
    templateUrl: './users-list.component.html'
})

export default class UsersList {
    protected employees = inject(UsersStore);

    handleGetEmployeeById (id: number) {
        this.employees.getEmployeeById(id);
        console.log('Selected employee: ',this.employees.selectedEmployeeById());
    }
}