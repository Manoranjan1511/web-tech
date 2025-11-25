

let appenddata=(number)=>{

let input=document.querySelector("input")

input.value += number

}

let del=()=>{

    let input=document.querySelector("input")
    input.value=input.value.slice(0,-1)

}

let cleardata=()=>
{
    let input=document.querySelector("input")

    input.value=""
}

let addData=()=>
{
    let input=document.querySelector("input")
    input.value=eval(input.value)

}








