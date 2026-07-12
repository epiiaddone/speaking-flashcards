

//Fisher-Yates Shuffle
//mutating
export function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}


export function getBgDifficultyColorClass(difficulty){

  switch(difficulty){
    case "level_1": return "bg-green-200";
    case "level_2": return "bg-orange-200";
    case "level_3": return "bg-red-200";
    default: return "bg-teal-50";  
}

}

