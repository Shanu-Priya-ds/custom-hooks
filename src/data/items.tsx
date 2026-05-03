//generate the string from 0-99 as item 1, item 2 ... item 100
// first param in callback is an element(ignored) and second param is index
export const items = Array.from({length:100}, (_,i)=> "item " + (i+1));
 