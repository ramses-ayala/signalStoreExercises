import { patchState, signalStore, withHooks, withMethods, withState } from "@ngrx/signals";
import { rxMethod } from "@ngrx/signals/rxjs-interop";
import { pipe, switchMap, tap } from "rxjs";
import { inject } from "@angular/core";
import { PostService } from "../services/posts.service";
import { tapResponse } from '@ngrx/operators';
import { Router } from "@angular/router";

export interface IPost {
    title: string
    body: string
}

type PostsState = {
    posts: IPost[],
    isLoading: boolean,
    error: string | null
};

const initialState: PostsState = {
    posts: [],
    isLoading: false,
    error: null
};

export const PostsStore = signalStore(
    { providedIn: 'root' },
    withState(initialState),
    withMethods((store => {
        const postService = inject(PostService);
        const router = inject(Router);
        return {
            loadPosts: rxMethod<void>(
                pipe(
                    tap(() => patchState(store, { isLoading: true, error: null })),
                    switchMap(() => postService.getPosts().pipe(
                        tapResponse({
                            next: (posts: IPost[]) => {
                                patchState(store, {
                                    posts,
                                    isLoading: false,
                                    error: null
                                });
                            },
                            error: (error: Error) => {
                                patchState(store, { error: error.message, isLoading: false });
                                console.error('Error getting posts: ', error);
                            }
                        })
                    ))
                )
            ),
            savePost: rxMethod<IPost>(
                pipe(
                    tap(() => patchState(store, { isLoading: true, error: null })),
                    switchMap((post) => postService.savePost(post).pipe(
                        tapResponse({
                            next: (post: IPost) => {
                                patchState(store, { posts: [...store.posts(), post], isLoading: false, error: null });
                                router.navigate(['/posts']);
                            },
                            error: (error: Error) => {
                                patchState(store, { error: error.message, isLoading: false });
                                console.log('Error saving post: ', error);
                            }
                        })
                    ))
                )
            )
        }
    })),
    withHooks({
        onInit(store) {
            store.loadPosts();
            console.log('djksajdksajdk')
        },
        onDestroy() {
            console.log('Destroying...');
        }
    })
)