import { Component, inject } from '@angular/core';
import { QrServices } from '../../services/qr.services';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-qr',
  imports: [FormsModule],
  templateUrl: './qr.html',
  styleUrl: './qr.css',
})
export class Qr {
  private qrService = inject(QrServices);

  textQr: string = '';
  imagenQr: string = '';

  generarQr() {
    this.qrService.getQr(this.textQr).subscribe({
      next: (data: any) => {
        this.imagenQr = data.image;
      },
      error: (err) => console.error('Error al generar el QR:', err),
    });
  }
}
