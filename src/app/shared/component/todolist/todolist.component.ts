import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Itodo } from '../../model/Itodo';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';

@Component({
  selector: 'app-todolist',
  templateUrl: './todolist.component.html',
  styleUrls: ['./todolist.component.scss'],
})
export class TodolistComponent implements OnInit {
  @Input() getAllTodos!: Itodo[];

  @Output() emitEditObj: EventEmitter<Itodo> = new EventEmitter<Itodo>();
  @Output() emitRemoveId: EventEmitter<number> = new EventEmitter<number>();

  constructor(private _matDialog: MatDialog) {}

  ngOnInit(): void {}

  onEdit(editObj: Itodo) {
    this.emitEditObj.emit(editObj);
  }
  onRemove(removeId: number) {
    let config = new MatDialogConfig();
    config.disableClose = true;
    config.width = '400px';
    config.data = `Are you sure to remove the todo item with id ${removeId}..?`;
    let matRef = this._matDialog.open(GetConfirmComponent, config);
    matRef.afterClosed().subscribe((getConfirm) => {
      if (getConfirm) {
        this.emitRemoveId.emit(removeId);
      }
    });
  }

  trackByFun(index: number , item : Itodo){
    return item.id;
  }
}
