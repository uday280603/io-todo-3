import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
import { NgForm } from '@angular/forms';
import { Itodo } from '../../model/Itodo';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss'],
})
export class TodoFormComponent implements OnInit, OnChanges {
  isInEditMode: boolean = false;

  @ViewChild('todoForm') todoForm!: NgForm;

  @Output() emitNewObj: EventEmitter<Itodo> = new EventEmitter<Itodo>();
   @Output() emitUpadteObj: EventEmitter<Itodo> = new EventEmitter<Itodo>();

  @Input() getEditobj!: Itodo;

  constructor() {}
  ngOnChanges(changes: SimpleChanges): void {
    if (!!changes['getEditobj'].currentValue) {
      this.todoForm.form.patchValue(this.getEditobj);
      this.isInEditMode = true;
    }
  }

  ngOnInit(): void {
  }

  onAdd() {
    if (this.todoForm.valid) {
      let NEW_OBJ = {
        ...this.todoForm.value,
        id: Date.now(),
      };
      (this.emitNewObj.emit(NEW_OBJ), this.todoForm.reset());
    }
  }

  onUpdate(){
    if (this.todoForm.valid) {
      let UPDATED_OBJ = {
        ...this.todoForm.value,
        id: this.getEditobj.id,
      };
      this.emitUpadteObj.emit(UPDATED_OBJ)
       this.todoForm.reset();
       this.isInEditMode = false;
    }

  }
}
