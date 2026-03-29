export function* toModel(raw: string, limit: number = 1000){
    const arrmodel = raw.split("");
    const model: Map<string, string[]> = new Map;
    for(let i = 0;i < arrmodel.length-1;i++){
        model.set(arrmodel[i], [...model.get(arrmodel[i])??[], arrmodel[i+1]])
        if(!(i % limit)) yield i / arrmodel.length;
    }
    return model;
}
export function evalNext(model: Map<string, string[]>, before: string){
    const arr = model.get(before);
    if(arr) return arr[Math.round(Math.random() * (arr.length-1))];
}
