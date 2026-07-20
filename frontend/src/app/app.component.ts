import { Component } from '@angular/core';
import { XyzComponent } from '../Componenets/xyz/xyz.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [XyzComponent],
  template: `<xyz></xyz>`
})
export class AppComponent {}
