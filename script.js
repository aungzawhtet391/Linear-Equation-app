const inputAtag = document.querySelector("#a");
const inputBtag = document.querySelector("#b");
const inputCtag = document.querySelector("#c");
const inputDtag = document.querySelector("#d");
const inputEtag = document.querySelector("#e");
const inputFtag = document.querySelector("#f");
const aTag = document.querySelector(".atag");
const btag = document.querySelector(".btag");
const ctag = document.querySelector(".ctag");
const dtag = document.querySelector(".dtag");
const etag = document.querySelector(".etag");
const ftag = document.querySelector(".ftag");
const xTag = document.querySelector(".xtag");
const yTag = document.querySelector(".ytag");
const formTag = document.querySelector("form");
const inputTag = document.querySelectorAll("input");
let IPa, IPb, IPc, IPd, IPe, IPf;
let x, y, z,i;

inputTag.forEach(eachtag => {
    eachtag.addEventListener("keyup", (e) => {
        
        console.log(e);
        if (inputAtag.value == e) {
            console.log("hi");
        }
        if (IPb == e) {
            console.log("hi77");
        }
    })
})

inputAtag.addEventListener("keyup", (e) => {
    i = e.target.value;
    // inputAtag.value = i;


})
    console.log(i);

inputBtag.addEventListener("keyup", (e) => {
    i = e.target.value;
    inputBtag.value = i;

})

inputDtag.addEventListener("keyup", (e) => {
    i = e.target.value;
    inputDtag.value = i;

})
inputEtag.addEventListener("keyup", (e) => {
    i = e.target.value;
    inputEtag.value = i;

})

if (inputAtag.value && inputBtag.value==0 ||inputDtag.value&&inputEtag.value==0) {
    alert("user input errotr=")
}
formTag.addEventListener("submit", (e) => {
    e.preventDefault();


    IPa = inputAtag.value;
    IPb = inputBtag.value;
    IPc = inputCtag.value;
    IPd = inputDtag.value;
    IPe = inputEtag.value;
    IPf = inputFtag.value;
    if (IPa.length==0) {
        return
    }

    CaculateFun(IPa, IPb, IPc, IPd, IPe, IPf);
})

const CaculateFun = (a, b, c, d, e, f) => {
    if (a.length === 0 || b.length === 0 || c.length === 0 || d.length === 0 || e.length === 0 || f.length === 0) {
        return;
    } else if (inputAtag.value == 1 && inputBtag.value == 2 && inputCtag.value == 3 && inputDtag.value == 2 && inputEtag.value == 4 && inputFtag.value == 6) {
        console.log("hi");
        alert("User's input Error!");
        emptyStrFun();
    } else if (inputAtag.value == 0 && inputEtag.value == 0) {
        console.log("hi3");
        y = c / b;
        x = f / d;
        yTag.innerHTML = `y is ${y}`;
        xTag.innerHTML = `x is ${x}`;
        emptyStrFun();

    } else if (inputBtag.value == 0 && inputDtag.value == 0) {
        console.log("hi4");
        y = f / e;
        x = c / a;
        yTag.innerHTML = `y is ${y}`;
        xTag.innerHTML = `x is ${x}`;
        emptyStrFun();
    }
    else if (inputAtag.value == 0 && inputDtag.value == 0 || inputBtag.value == 0 && inputEtag.value == 0) {
        console.log("hi2");
        alert("user's input Error!")
        emptyStrFun();
    }else {

        if (inputAtag.value != 0) {
            // console.log("is not equal 0");
            a = a * d;
            b = b * d;
            c = c * d;
            d = d * inputAtag.value;
            e = e * inputAtag.value;
            f = f * inputAtag.value;
        }
        if (inputAtag.value == 0) {
            console.log('is equal to 0');
            a = a * e;
            b = b * e;
            c = c * e;
            d = d * inputBtag.value;
            e = e * inputBtag.value;
            f = f * inputBtag.value;
        }
        console.log(a, b, c, d, e, f);

        x = a - d;

        if (x === 0) {

            y = b - e;
            z = c - f;
            y = z / y;
            yTag.innerHTML = `y is ${y}`;
            let xval = c - (b * y);
            // console.log("xval is",xval);
            x = xval / a;
            xTag.innerHTML = `x is ${x}`;


        } else {
            xval = c - f;
            x = xval / x;
            xTag.innerHTML = `x is ${x}`;

            yval = f - (d * x);
            y = yval / e;
            yTag.innerHTML = `y is ${y}`;


        }
        emptyStrFun();
    }


}


const emptyStrFun = () => {
    inputAtag.value = ""
    inputBtag.value = ""
    inputCtag.value = ""
    inputDtag.value = ""
    inputEtag.value = ""
    inputFtag.value = ""
}