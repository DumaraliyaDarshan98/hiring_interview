import { Component, input, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { AssessmentQuestion } from '../../interfaces/assessment-question.interface';

@Component({
  selector: 'app-question-card',
  standalone: true,
  imports: [FormsModule, MatFormFieldModule, MatInputModule, MatRadioModule],
  templateUrl: './question-card.component.html',
  styleUrl: './question-card.component.scss',
})
export class QuestionCardComponent {
  readonly question = input.required<AssessmentQuestion>();
  readonly answer = input<string>('');
  readonly answerChange = output<string>();

  onAnswerChange(value: string): void {
    this.answerChange.emit(value);
  }
}
