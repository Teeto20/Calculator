const dis = document.getElementById("display");
const buttons = document.querySelectorAll("button");
const ans = document.getElementById("ans");


buttons.forEach((item) => {
    item.onclick = () => {
        if (item.id == "clear") {
            dis.innerText = "0";
            ans.innerText = "Ans =";
        }
        else if (item.id == "backspace") {
            let str = dis.innerText.toString();
            dis.innerText = str.slice(0 , str.length - 1);
            if (dis.innerText == "") {
                dis.innerText = "0";
            }
        } else if (dis.innerText != "" && item.id == "equal") {
            if(dis.innerText == "0"){
                ans.innerText = "Ans = "+"0";
            }
            ans.innerText = "Ans = "+ eval(dis.innerText);
        }
         else {
            if (dis.innerText == "0") {
                dis.innerText = "";
            }
            dis.innerText += item.id;
        }
        
    };
});

document.addEventListener("keydown", (event) => {
    const key = event.key;
    if (!isNaN(key) || "()+-*/.".includes(key)) {
        if (dis.innerText == "0") {
            dis.innerText = "";
        }
        dis.innerText += key;
    } else if (key === "Enter"|| key === "=") {
        if (dis.innerText != "") {
            ans.innerText = "Ans = " + eval(dis.innerText);
            dis.innerText = ans.innerText.split(" ")[2];
        }
        const equalButton = Array.from(buttons).find(btn => btn.id === "equal");
        if (equalButton) {
            equalButton.classList.add("active");
            setTimeout(() => equalButton.classList.remove("active"), 200);
        }
    } else if (key === "Backspace") {
        let str = dis.innerText.toString();
        dis.innerText = str.slice(0, str.length - 1);
        if (dis.innerText == "") {
            dis.innerText = "0";
        }
        const backspaceButton = Array.from(buttons).find(btn => btn.id === "backspace");
        if (backspaceButton) {
            backspaceButton.classList.add("active");
            setTimeout(() => backspaceButton.classList.remove("active"), 200);
        }
    } else if (key === "Escape") {
        dis.innerText = "0";
        ans.innerText = "Ans =";
        const clearButton = Array.from(buttons).find(btn => btn.id === "clear");
        if (clearButton) {
            clearButton.classList.add("active");
            setTimeout(() => clearButton.classList.remove("active"), 200);
        }
        
    }
    const button = Array.from(buttons).find(btn => btn.id === key);
    if (button) {
        button.classList.add("active");
        setTimeout(() => button.classList.remove("active"), 200);
    }
});



