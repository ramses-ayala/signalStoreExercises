import { inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { IPost } from "../states/posts.store";
import { HttpClient } from "@angular/common/http";
import { IEmployee } from "../interfaces/users/user.interface";

@Injectable({
    providedIn: 'root'
})

export class UserService {
    private http = inject(HttpClient)

    getEmployees(): Observable<IEmployee[]> {
        return this.http.get<IEmployee[]>(`https://jsonplaceholder.typicode.com/users`)
    }
}