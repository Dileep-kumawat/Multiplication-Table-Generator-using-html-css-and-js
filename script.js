let inp = document.querySelector("input");
let btn = document.querySelector("button");
let table = document.querySelector("#table");
btn.addEventListener("click", () => {
    if (!inp.value) return alert("Please Enter a number");
    let val = Number(inp.value);
    table.innerHTML = "";
    let ul = document.createElement('ul');
    for (let i = 1; i < 11; i++) {
        let li = document.createElement("li");
        li.textContent = `${val} X ${i} = ${val * i}`;
        ul.appendChild(li);
    }
    table.appendChild(ul);
})