import { inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { IPost } from "../states/posts.store";
import { HttpClient } from "@angular/common/http";

@Injectable({
    providedIn: 'root'
})

export class PostService {
    private http = inject(HttpClient)

    getPosts(): Observable<IPost[]> {
        return this.http.get<IPost[]>(`https://jsonplaceholder.typicode.com/posts`)
    }

    savePost (postData: IPost): Observable<IPost> {
        return this.http.post<IPost>(`https://jsonplaceholder.typicode.com/posts`, postData);
    }
}