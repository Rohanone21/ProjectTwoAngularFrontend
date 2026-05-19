export interface InterviewQuestion{
  companyName:string,
  topic:string,
  numberOfQuestions:number
}

export interface InterviewQuestionResponse{
  question:string,
  answer:string,
  difficulty:number
}