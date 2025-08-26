import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  elapsedTime = 0; // in seconds
  isRunning = false;
  startTimestamp = 0;
  animationFrameId: any;

  Math = Math; // allow Math in template

  constructor(private cdr: ChangeDetectorRef) {}

  get minutes(): string {
    return Math.floor(this.elapsedTime / 60).toString().padStart(2, '0');
  }

  get seconds(): string {
    return Math.floor(this.elapsedTime % 60).toString().padStart(2, '0');
  }

  get progress(): number {
    // 0 → 1 progress within the current minute
    return (this.elapsedTime % 60) / 60;
  }

  get strokeDasharray(): number {
    return 2 * Math.PI * 90;
  }

  get strokeDashoffset(): number {
    return (1 - this.progress) * this.strokeDasharray;
  }

  startTimer() {
    if (!this.isRunning) {
      this.isRunning = true;
      this.startTimestamp = performance.now() - this.elapsedTime * 1000;

      // start update loop for smooth rendering
      this.updateTimer();
    }
  }

  updateTimer = () => {
    if (!this.isRunning) return;

    const now = performance.now();
    this.elapsedTime = (now - this.startTimestamp) / 1000;

    // trigger change detection for UI updates
    this.cdr.detectChanges();
    this.animationFrameId = requestAnimationFrame(this.updateTimer);
  };

  stopTimer() {
    this.isRunning = false;
    cancelAnimationFrame(this.animationFrameId);
  }

  resetTimer() {
    this.stopTimer();
    this.elapsedTime = 0;
  }
}
