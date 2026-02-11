import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; 
import { UsuarioServicio, Usuario } from '../../services/usuario-servicio';

@Component({
  selector: 'app-formulario',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './formulario.html',
  styleUrl: './formulario.css'
})
export class Formulario implements OnInit {

  private servicioUsuario = inject(UsuarioServicio);

  listaUsuarios = signal<Usuario[]>([]);

  nuevoUsuario: Usuario = {
    name: '',
    email: '',
    phone: ''
  };

  ngOnInit(): void {
    this.obtenerUsuarios();
  }

 
  obtenerUsuarios() {
    this.servicioUsuario.getUsuarios().subscribe(usuarios => {
      this.listaUsuarios.set(usuarios);
    });
  }

  
  guardar() {
    if (this.nuevoUsuario.name && this.nuevoUsuario.email) {
      this.servicioUsuario.postUsuario(this.nuevoUsuario).subscribe({
        next: (respuesta) => {
          alert('¡Guardado!');
          this.listaUsuarios.update(u => [...u, respuesta]);
          this.nuevoUsuario = { name: '', email: '', phone: '' };
        },
        error: (e) => console.error(e)
      });
    } else {
      alert('Completa los datos');
    }
  }
}