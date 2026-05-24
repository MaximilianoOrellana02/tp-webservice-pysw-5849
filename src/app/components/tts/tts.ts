import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TtsService } from '../../services/tts.service.ts';

@Component({
  selector: 'app-tts',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './tts.html'
})
export class TtsComponent {

  texto: string = '';
  audioUrl: string = '';

  constructor(private ttsService: TtsService) {}

  generarAudio() {

    if (!this.texto.trim()) return;

    this.ttsService.convertirTexto(this.texto)
      .subscribe({
        next: (audioBlob) => {

          const blobUrl = URL.createObjectURL(audioBlob);

          this.audioUrl = blobUrl;
        },
        error: (err) => {
          console.error('Error:', err);
        }
      });
  }
}