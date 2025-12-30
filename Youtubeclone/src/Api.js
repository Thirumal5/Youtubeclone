export const Api_key="AIzaSyBiaSwsIQtiogojzfbAZ8725WG7ra9rbIk";


export const valueCounter=(value)=>{
  if(value>=1000000){
    return Math.floor(value/1000000)+'M'
  }
    else if(value>=1000){
        return Math.floor(value/1000)+'k'
    }
    else
    {
        return value;
    }
}