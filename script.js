let input = document.querySelector("#input-num");

let ac = document.querySelector("#ac");
let del = document.querySelector("#del");

let equalsTo = document.querySelector("#equals-to");

let digit = document.querySelectorAll(".digit");
let operator = document.querySelectorAll(".operator");


digit.forEach((dig) =>
{
    dig.addEventListener("click", function()
    {
        input.style.color = "white";
        input.value += dig.textContent;
    });
});

operator.forEach((oper) =>
{
    oper.addEventListener("click", function()
    {
        input.style.color = "white";
        input.value += oper.textContent;
    });
});

ac.addEventListener("click", function()
{
    input.style.color = "white";
    input.value = "";
});

del.addEventListener("click", function()
{
    input.style.color = "white";
    input.value = input.value.slice(0, -1);
});

equalsTo.addEventListener("click", function()
{
    try 
    {
        input.value = eval(input.value);
        input.style.color = "#00FF00";
    }
    catch{
        input.value = "ERROR";
        input.style.color = "red";
    }
});

document.addEventListener("keydown", function()
{
    if (event.key === "Enter")
    {
        try 
    {
        input.value = eval(input.value);
        input.style.color = "#00FF00";
    }
    catch{
        input.value = "ERROR";
        input.style.color = "red";
    }
    }
});