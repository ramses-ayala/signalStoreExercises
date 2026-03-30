import { Component, inject } from "@angular/core";
import { PostsStore } from "../../states/posts.store";

@Component({
    selector: 'products-list',
    templateUrl: './posts-list.component.html'
})

export default class ProductList {
    protected posts = inject(PostsStore);
}