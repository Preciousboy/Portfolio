const element = document.getElementById('header')
const Services = document.getElementById('Services')
const journey = document.getElementById('journey')
const myskills = document.getElementById('myskills')
const contact = document.getElementById('contact')
const nav = document.getElementById('nav')


const originalState = {
    boxShadow: element.innerHTML,
    className: element.className,
    style: element.getAttribute('header')
}

const originalState1 = {
    boxShadow: Services.innerHTML,
    className: Services.className,
    style: Services.getAttribute('Services')
}

const originalState2 = {
    boxShadow: journey.innerHTML,
    className: journey.className,
    style: journey.getAttribute('journey')
}

const originalState3 = {
    boxShadow: myskills.innerHTML,
    className: myskills.className,
    style: myskills.getAttribute('myskills')
}

const originalState4 = {
    boxShadow: contact.innerHTML,
    className: contact.className,
    style: contact.getAttribute('contact')
}
const originalState5 = {
    backgroundColor: nav.innerHTML,
    className: nav.className,
    style: nav.getAttribute('nav')
}

function lightmode() {
    document.getElementById('header').style.backgroundColor = "white";
    document.getElementById('Services').style.backgroundColor = "white";
    document.getElementById('Services').style.boxShadow = "none"
    document.getElementById('journey').style.backgroundColor = "white";
    document.getElementById('journey').style.boxShadow = "none"
    document.getElementById('myskills').style.backgroundColor = "white";
    document.getElementById('myskills').style.boxShadow = "none"
    document.getElementById('contact').style.backgroundColor = "white";
    document.getElementById('contact').style.boxShadow = "none"

    document.getElementById('p-intro').style.cssText = "color: black; text-shadow: none"
    document.getElementById('h1-intro').style.cssText = "color: black; text-shadow: none"
    document.getElementById('img').style.boxShadow = "none"
    document.getElementById('a1').style.cssText = "color: black"
    document.getElementById('a2').style.cssText = "color: black"
    document.getElementById('a3').style.cssText = "color: black"
    document.getElementById('a4').style.cssText = "color: black"
    document.getElementById('a5').style.cssText = "color: black"
    document.getElementById('light').style.cssText = "color: black"
    document.getElementById('dark').style.cssText = "color: black"
    document.getElementById('dp').style.cssText = "color: black; border: 2px solid black"
    document.getElementById('nav').style.cssText = "background-color: silver; margin-left: 0; padding-bottom: 10px"
    document.getElementById('header').style.overflow = "hidden"
    document.getElementById('Services').style.backgroundColor = "silver";
    document.getElementById('h1-services').style.color = "black";
    document.getElementById('d1-services').style.backgroundColor = "silver";
    document.getElementById('d2-services').style.backgroundColor = "silver";
    document.getElementById('d3-services').style.backgroundColor = "silver";
    document.getElementById('i1').style.cssText = "background-color: silver; border: 2px solid black"
    document.getElementById('i2').style.cssText = "background-color: silver; border: 2px solid black"
    document.getElementById('i3').style.cssText = "background-color: silver; border: 2px solid black"

    document.getElementById('1i').style.cssText = "color: black"
    document.getElementById('2i').style.cssText = "color: black"
    document.getElementById('3i').style.cssText = "color: black"
    document.getElementById('h3-services1').style.cssText = "color: black"
    document.getElementById('h3-services2').style.cssText = "color: black"
    document.getElementById('h3-services3').style.cssText = "color: black"
    document.getElementById('p1-services').style.cssText = "color: black"
    document.getElementById('p2-services').style.cssText = "color: black"
    document.getElementById('p3-services').style.cssText = "color: black"

    document.getElementById('btn4').style.cssText = "color: black"
    document.getElementById('btn2').style.cssText = "color: black"
    document.getElementById('btn3').style.cssText = "color: black"

    document.getElementById('journey1').style.cssText = "box-shadow: none; background-color: silver"
    document.getElementById('journey').style.cssText = "background-color: white"
    document.getElementById('h1-journey').style.cssText = "color: black"

    document.getElementById('h3-journey').style.cssText = "color: black"
    document.getElementById('h2-j1').style.cssText = "color: black"
    document.getElementById('h3-j1').style.cssText = "color: black"
    document.getElementById('p-j1').style.cssText = "color: black"

    document.getElementById('h2-j2').style.cssText = "color: black"
    document.getElementById('h3-j2').style.cssText = "color: black"
    document.getElementById('p-j2').style.cssText = "color: black"
    
    document.getElementById('h2-j3').style.cssText = "color: black"
    document.getElementById('h3-j3').style.cssText = "color: black"
    document.getElementById('p-j3').style.cssText = "color: black"

    
    document.getElementById('h2-j4').style.cssText = "color: black"
    document.getElementById('h3-j4').style.cssText = "color: black"
    document.getElementById('p-j4').style.cssText = "color: black"

    
    document.getElementById('h2-j6').style.cssText = "color: black"
    document.getElementById('h3-j6').style.cssText = "color: black"
    document.getElementById('p-j6').style.cssText = "color: black"
    document.getElementById('h3-exp').style.cssText = "color: black"

    document.getElementById('myskills').style.cssText = "background-color: silver; box-shadow: none"
    document.getElementById('skill-cont').style.cssText = "background-color: silver"
    document.getElementById('coding-cont').style.cssText = "background-color: silver"
    document.getElementById('prof-cont').style.cssText = "background-color: silver"

    document.getElementById('h1-skill').style.cssText = "color: black"
    document.getElementById('ht1').style.cssText = "color: black"
    document.getElementById('percent1').style.cssText = "color: black"
    document.getElementById('ht2').style.cssText = "color: black"
    document.getElementById('percent2').style.cssText = "color: black"
    document.getElementById('ht3').style.cssText = "color: black"
    document.getElementById('percent3').style.cssText = "color: black"
    document.getElementById('ht4').style.cssText = "color: black"
    document.getElementById('percent4').style.cssText = "color: black"

    document.getElementById('ht5').style.cssText = "color: black"
    document.getElementById('percent5').style.cssText = "color: black"
    document.getElementById('ht6').style.cssText = "color: black"
    document.getElementById('percent6').style.cssText = "color: black"
    document.getElementById('ht7').style.cssText = "color: black"
    document.getElementById('percent7').style.cssText = "color: black"
    document.getElementById('ht8').style.cssText = "color: black"
    document.getElementById('percent8').style.cssText = "color: black"

    document.getElementById('h2-profe').style.cssText = "color: black"
    document.getElementById('h2-code').style.cssText = "color: black"
    
    
}

function darkmode() {
    element.innerHTML = originalState.boxShadow;
    element.className = originalState.className;
    element.setAttribute('style', originalState.style)

    Services.innerHTML = originalState1.boxShadow;
    Services.className = originalState1.className;
    Services.setAttribute('style', originalState1.style)

    journey.innerHTML = originalState2.boxShadow;
    journey.className = originalState2.className;
    journey.setAttribute('style', originalState2.style)

    myskills.innerHTML = originalState3.boxShadow;
    myskills.className = originalState3.className;
    myskills.setAttribute('style', originalState3.style)

    contact.innerHTML = originalState4.boxShadow;
    contact.className = originalState4.className;
    contact.setAttribute('style', originalState4.style)

    nav.innerHTML = originalState5.backgroundColor;
    nav.className = originalState5.className;
    nav.setAttribute('style', originalState5.style)
}