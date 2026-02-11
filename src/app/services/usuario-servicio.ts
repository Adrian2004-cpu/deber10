import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

// 1. INTERFAZ ESTRICTA (El "contrato" de datos)
// Definimos exactamente qué campos tiene un usuario.
export interface Usuario {
  id?: number;       // Opcional (?) porque al crear uno nuevo, aún no tiene ID
  name: string;      // La API usa 'name', no 'nombre'
  email: string;
  phone: string;     // La API usa 'phone', no 'telefono'
  username?: string; // Opcional
  website?: string;  // Opcional
}

@Injectable({
  providedIn: 'root',
})
export class UsuarioServicio {
  
  private http = inject(HttpClient);
  private API_URL = 'https://jsonplaceholder.typicode.com/users';

  // 2. GET: Devuelve una LISTA de Usuarios (Usuario[])
  // Ya no usamos 'any', ahora prometemos que devolveremos un array de Usuario
  getUsuarios(): Observable<Usuario[]> {
      return this.http.get<Usuario[]>(this.API_URL);
  }

  // 3. GET: Devuelve UN solo Usuario
  getUsuario(id: number): Observable<Usuario> {
      return this.http.get<Usuario>(`${this.API_URL}/${id}`);
  }

  // 4. POST: Recibe un Usuario estricto y devuelve el Usuario creado
  // TypeScript te gritará en rojo si intentas enviar algo que no sea un Usuario
  postUsuario(usuario: Usuario): Observable<Usuario> {
      return this.http.post<Usuario>(this.API_URL, usuario);
  }

}