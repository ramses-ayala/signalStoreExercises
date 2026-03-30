import { Component, inject } from "@angular/core";
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from "@angular/forms";
import { PostsStore } from "../../states/posts.store";

@Component({
    selector: 'post-form',
    templateUrl: './post-form.component.html',
    imports: [ReactiveFormsModule]
})

export default class PostForm {
    protected readonly formPosts = new FormGroup({
        title: new FormControl('', Validators.required),
        body: new FormControl('', Validators.required)
    })

    protected posts = inject(PostsStore);

    onSubmit () {
        if (!this.formPosts.valid) {
            console.log('no es valido...')
            return;    
        }

        this.posts.savePost({ 
            title: this.formPosts.value['title'] ?? '',
            body: this.formPosts.value['body'] ?? ''
        });
    }
}