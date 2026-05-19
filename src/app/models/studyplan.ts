export interface studyplan{
  id:number,
  days:number
}

export interface studyPlanResponse{
  days:[{dayNumber:number,title:string}];
}