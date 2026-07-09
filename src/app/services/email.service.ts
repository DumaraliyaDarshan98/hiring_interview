import { Injectable } from '@angular/core';
import emailjs from '@emailjs/browser';
import { environment } from '../../environments/environment';
import { AssessmentSubmission } from '../interfaces/assessment-submission.interface';
import { ASSESSMENT_QUESTIONS } from '../models/assessment-questions.data';

@Injectable({ providedIn: 'root' })
export class EmailService {
  async sendAssessment(submission: AssessmentSubmission): Promise<void> {
    const { candidate, location, microphone, browserInfo, answers } = submission;

    const answersText = ASSESSMENT_QUESTIONS.map((q) => {
      const answer = answers[q.id] ?? 'Not answered';
      return `Q${q.id} [${q.topic}] (${q.type.toUpperCase()}): ${q.question}\nAnswer: ${answer}`;
    }).join('\n\n');

    const templateParams = {
      candidate_name: candidate.fullName,
      candidate_email: candidate.email,
      candidate_mobile: candidate.mobile,
      candidate_city: candidate.city,
      candidate_experience: candidate.yearsOfExperience.toString(),
      candidate_company: candidate.currentCompany,
      candidate_current_ctc: candidate.currentCtc,
      candidate_expected_ctc: candidate.expectedCtc,
      candidate_notice_period: candidate.noticePeriod,
      candidate_skills: candidate.skills,
      location_latitude: location.latitude?.toString() ?? 'N/A',
      location_longitude: location.longitude?.toString() ?? 'N/A',
      location_accuracy: location.accuracy?.toString() ?? 'N/A',
      location_timestamp: location.timestamp ?? 'N/A',
      location_permission: location.permissionGranted ? 'Granted' : 'Denied',
      microphone_permission: microphone.permissionGranted ? 'Granted' : 'Denied',
      microphone_timestamp: microphone.timestamp ?? 'N/A',
      browser_user_agent: browserInfo.userAgent,
      browser_platform: browserInfo.platform,
      browser_language: browserInfo.language,
      browser_screen_resolution: browserInfo.screenResolution,
      assessment_answers: answersText,
      message: this.buildEmailBody(submission),
    };

    await emailjs.send(
      environment.emailJs.serviceId,
      environment.emailJs.templateId,
      templateParams,
      environment.emailJs.publicKey
    );
  }

  private buildEmailBody(submission: AssessmentSubmission): string {
    const { candidate, location, microphone, browserInfo, answers } = submission;

    const candidateSection = [
      '=== CANDIDATE DETAILS ===',
      `Name: ${candidate.fullName}`,
      `Email: ${candidate.email}`,
      `Mobile: ${candidate.mobile}`,
      `City: ${candidate.city}`,
      `Experience: ${candidate.yearsOfExperience} years`,
      `Current Company: ${candidate.currentCompany}`,
      `Current CTC: ${candidate.currentCtc}`,
      `Expected CTC: ${candidate.expectedCtc}`,
      `Notice Period: ${candidate.noticePeriod}`,
      `Skills: ${candidate.skills}`,
    ].join('\n');

    const locationSection = [
      '\n=== LOCATION ===',
      `Latitude: ${location.latitude ?? 'N/A'}`,
      `Longitude: ${location.longitude ?? 'N/A'}`,
      `Accuracy: ${location.accuracy ?? 'N/A'}`,
      `Timestamp: ${location.timestamp ?? 'N/A'}`,
      `Permission: ${location.permissionGranted ? 'Granted' : 'Denied'}`,
    ].join('\n');

    const microphoneSection = [
      '\n=== MICROPHONE ===',
      `Permission: ${microphone.permissionGranted ? 'Granted' : 'Denied'}`,
      `Timestamp: ${microphone.timestamp ?? 'N/A'}`,
    ].join('\n');

    const browserSection = [
      '\n=== BROWSER INFORMATION ===',
      `User Agent: ${browserInfo.userAgent}`,
      `Platform: ${browserInfo.platform}`,
      `Language: ${browserInfo.language}`,
      `Screen Resolution: ${browserInfo.screenResolution}`,
    ].join('\n');

    const answersSection = [
      '\n=== ASSESSMENT ANSWERS ===',
      ...ASSESSMENT_QUESTIONS.map((q) => {
        const answer = answers[q.id] ?? 'Not answered';
        return `\nQ${q.id}. [${q.topic}] ${q.question}\nAnswer: ${answer}`;
      }),
    ].join('\n');

    return `${candidateSection}${locationSection}${microphoneSection}${browserSection}${answersSection}`;
  }
}
