
export interface CompanyCodingQuestion{
companyName:string,
topic:string,
numberOfQuestions:number
}


export interface CompanyCodingQuestionResponse{
  title:string,
  problemStatement:string,
  inputFormat:string,
  outputFormat:string,
  constraints:string,
  sampleInputs:string[],
  sampleOutputs:string[],
}

export interface DaywiseCodingQuestionRequest{
  dayNumber:number,
  dayTitle:string,
}

export interface DaywiseCodingQuestionResponse{
  title:string,
problemStatement:string,
 inputFormat:string,
 outputFormat:string,
constraints:string,
sampleInputs:string[],
 sampleOutputs:string[],
}