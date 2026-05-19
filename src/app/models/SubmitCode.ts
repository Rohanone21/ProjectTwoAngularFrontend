export interface SubmitCode{
  code:string,
  language:string 
}

export interface CodeResponse{
"marks": number
  "isCorrect": true,
  "errors": [],
  "feedback":string,
  "output":string,
  "expectedOutput": string
}