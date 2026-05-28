import { Component, OnInit } from '@angular/core';
import { Itodo } from '../../model/Itodo';
import { todoData } from '../../const/todoData';
import { SnackBarService } from '../../service/snackBar.service';

@Component({
  selector: 'app-todo-dashboard',
  templateUrl: './todo-dashboard.component.html',
  styleUrls: ['./todo-dashboard.component.scss'],
})
export class TodoDashboardComponent implements OnInit {
  todosArr!: Itodo[];
  editObjTopatch!: Itodo;

  constructor(private _snackBar: SnackBarService) {}

  ngOnInit(): void {
    this.todosArr = todoData;
  }

  getNewTodo(newObj: Itodo) {
    this.todosArr.unshift(newObj);
    this._snackBar.openSnackBar(
      `New Todo with id ${newObj.id} is Added Successfully..!`,
    );
  }

  getEditObj(editObj: Itodo) {
    this.editObjTopatch = editObj;
  }
  getUpdated(updatedObj: Itodo) {
    let GETINDEX = this.todosArr.findIndex((t) => t.id === updatedObj.id);
    this.todosArr[GETINDEX] = updatedObj;
    this._snackBar.openSnackBar(
      ` Todo with id ${updatedObj.id} is Upadetd Successfully..!`,
    );
  }

  getRemoveId(removeId :number){
    let GETINDEX = this.todosArr.findIndex((t) => t.id === removeId);
    this.todosArr.splice(GETINDEX,1);
     this._snackBar.openSnackBar(
      ` Todo with id ${removeId} is Removed Successfully..!`,
    );


  }
}
