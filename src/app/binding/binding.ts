import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-binding',
  imports: [FormsModule],
  templateUrl: './binding.html',
  styles: ``,
})
export class Binding {
changeStatus() {
this.status = !this.status;
}
interpolatiionValue: string = 'Hello from Binding Component!';
status: boolean = false;
name: string = "";
}
