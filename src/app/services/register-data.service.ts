import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ContactUsBody, TestDriveRequest } from '../interfaces/register.insterface';

@Injectable({
  providedIn: 'root',
})
export class RegisterDataService {

  private http = inject(HttpClient);

  private api = 'https://alertaapi-rx5enbpzza-uc.a.run.app/lead';

  constructor() { }

  // ✅ FORMULARIO CONTACTO (YA FUNCIONABA)
  public contactUs(data: ContactUsBody) {
    return this.http.post(this.api, {
      nombre: data.name,
      apellidoPaterno: data.surnames,
      telefono: data.phone,
      email: data.email,
      mensaje: data.message,
      fuente: 'Contacto Web'
    });
  }

  // 🔥 FORMULARIO TEST DRIVE (ARREGLADO)
  public testDriveRequest(data: TestDriveRequest) {
    return this.http.post(this.api, {
      nombre: data.name,
      apellidoPaterno: data.surnames, // ✅ correcto
      telefono: data.phone,
      email: data.email,
      producto: data.model,
      mensaje: `Prueba de manejo - Modelo: ${data.model}`,
      fuente: 'Test Drive Home'
    });
  }
}