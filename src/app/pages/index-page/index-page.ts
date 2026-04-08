import { Component, signal } from '@angular/core';
import { Collapse } from '../../components/collapse/collapse';
import { FormsModule } from '@angular/forms';
import { ReversePipe } from '../../pipes/reverse-pipe';

@Component({
  selector: 'app-index-page',
  imports: [Collapse, FormsModule, ReversePipe],
  templateUrl: './index-page.html',
  styleUrl: './index-page.css',
})
export class IndexPage {
  input = signal('');
  todos = signal<string[]>(['КУпить молоко']);

  addTodo() {
    this.todos.update((prev) => [...prev, this.input()]);
    this.input.set('');
  }
}
