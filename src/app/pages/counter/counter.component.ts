import { Component, inject } from "@angular/core";
import { counterStore } from "../../states/counter.store";

@Component({
    selector: 'counter',
    templateUrl: './counter.component.html'
})

export default class Counter {
    readonly store = inject(counterStore);
}