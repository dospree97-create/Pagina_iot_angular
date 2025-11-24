import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contactenos',
  imports: [FormsModule],
  standalone: true,
  templateUrl: './contactenos.html',
  styleUrl: './contactenos.css',
})
export class Contactenos {
      onSubmit(form: any) {
     console.log('Datos del formulario:', form.value);
    }

}
    // Recuerda que este método va dentro de contactenos.component.ts
