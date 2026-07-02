export interface AssesmentRequest{
  topic:string,
  mcqCount:number,
  codingCount:number
}

export interface AssesmentResponse{
assessmentId:number,
topic:string,
createdAt:string,
tutorId:'3fa85f64-5717-4562-b3fc-2c963f66afa6',

mcqs:[{id:number,assessmentId:number,question:string,optionA:string,optionB:string,optionC:string,optionD:string,correctAnswer:string}],

codingQuestions:[{id:number,assessmentId:number,title:string,problemStatement:string,inputFormat:string,outputFormat:string,constraints:string,solution:string,sampleInputs:string[],sampleOutputs:string[]}]

}

export interface SubmitAssessmentRequest{
assessmentId:0,
studentId:"3fa85f64-5717-4562-b3fc-2c963f66afa6",
tutorId:"554c812c-1c25-49a2-a61b-720e67c03d38",
email:string,
title:string,
mcqs:[{questionId:number,answer:string,correctAnswer:string}],
coding:[{problem:string,code:string,language:string}]

}

export interface SubmitAssessmentResponse{
id:0,
assessmentId:0,
title:string,
studentId:"3fa85f64-5717-4562-b3fc-2c963f66afa6",
tutorId:"b81308ed-8b12-4ffc-9f18-4085d87bbf86"

mcqScore:number,
codingScore:number,
totalScore:number,
analysis:string,
strengths:string,
weaknesses:string,
recommendation:string
}

export interface  AssessmentResultResponse{
studentId:"3fa85f64-5717-4562-b3fc-2c963f66afa6",

assessmentId:0,
totalScore:number,
mcqScore:number,
codingScore:number,
analysis:string,
submittedAt:string
}

export interface InterviewQuestionRequest{
topic:string,
role:string,
company:string,
numberOfQuestions:number
}

export interface InterviewQuestionResponses{
  questionNumber:number,
  question:string
}

export interface EvaluateRequest{
  role:string,
  question:string,
  answer:string
}


export interface EvaluateResponse{
   score:number,
  feedback:string,
  strengths:string[],
  weaknesses:string[],
  suggestedAnswer:string
}

export interface FinalResultRequest{
  email:string,
  role:string,
  totalQuestions:number
  results:EvaluateResponse[]
}

export interface FinalResultResponse{
role:string,
totalQuestions:number,
answeredQuestions:number,
skippedQuestions:number,
totalScore:number,
maximumScore:number,
percentage:number,
averageScore:number,
keyStrengths:string[],
keyWeaknesses:string[],
overallFeedback:string,
recommendation:string,
hiringVerdict:string
}
export interface InterViewMailRequest{
  email:string,
  role:string,
  totalQuestions:number
  results:EvaluateResponse[]
}

export interface InterViewMailResponse{
role:string,
totalQuestions:number,
answeredQuestions:number,
skippedQuestions:number,
totalScore:number,
maximumScore:number,
percentage:number,
averageScore:number,
keyStrengths:string[],
keyWeaknesses:string[],
overallFeedback:string,
recommendation:string,
hiringVerdict:string
}

export interface  NotesSumarizeRequest{
  content:string
}

export interface NotesSumarizeResponse{
summary:string,
importantPoints:string[],
keywords:string[]
}

export interface RevisionRequest{
  notes:string,
}

export interface RevisionResponse{
quickRevision:string,
importantPoints:string[],
keywords:string[],
codingQuestions:[{question:string,answer:string}],
interviewQuestions:[{question:string,answer:string}],
mindMap:string,
flowChart:string,
revisionTips:string[],
commonMistakes:string[],
complexityTable:[{operation:string,complexity:string}]
}


