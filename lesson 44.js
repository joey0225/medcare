let dark= document.getElementsByTagName("button")[0]
let light= document.getElementsByTagName("button")[1]

let header= document.getElementsByClassName("header")[0]
let nav= document.getElementsByClassName("nav")[0]
let nav1= document.getElementsByClassName("nav")[1]
let nav2= document.getElementsByClassName("nav")[2]
let nav3= document.getElementsByClassName("nav")[3]
let nav4= document.getElementsByClassName("nav")[4]
let nav5= document.getElementsByClassName("nav")[5]
let hero= document.getElementsByClassName("hero")[0]
let btn= document.getElementsByClassName("btn")[0]
let abt= document.getElementsByClassName("about")[0]
let tl= document.getElementsByClassName("timeline-item left")[0]
let tl1= document.getElementsByClassName("timeline-item left")[1]
let tl2= document.getElementsByClassName("timeline-item left")[2]
let tl3= document.getElementsByClassName("timeline-item right")[0]
let tl4= document.getElementsByClassName("timeline-item right")[1]
let patients= document.getElementsByClassName("patients")[0]
let testimonials= document.getElementsByClassName("testimonial")[0]
dark.addEventListener("click", function() {
document.body.style.backgroundColor="black"
document.body.style.color="white"
dark.classList.add("hide")
light.classList.remove("hide")
light.style.backgroundColor="white"
light.style.color="black"
header.style.backgroundColor="#4a4a4aff"
header.style.color="white"
nav.style.color="white"
nav1.style.color="white"
nav2.style.color="white"
nav3.style.color="white"
nav4.style.color="white"
nav5.style.color="white"
hero.style.backgroundColor="black"
hero.style.color="white"
btn.style.color="white"
abt.style.backgroundColor="#3b3b3bff"
tl.style.backgroundColor="#212121ff"
tl1.style.backgroundColor="#212121ff"
tl2.style.backgroundColor="#212121ff"
tl3.style.backgroundColor="#212121ff"
tl4.style.backgroundColor="#212121ff"
patients.style.backgroundColor="#212121ff"
testimonials.style.backgroundColor="black"
})
light.addEventListener("click", function() {
document.body.style.backgroundColor="white"
document.body.style.color="black"
light.classList.add("hide")
dark.classList.remove("hide")
header.style.backgroundColor="#f8f9fa"
header.style.color="black"
nav.style.color="black"
nav1.style.color="black"
nav2.style.color="black"
nav3.style.color="black"
nav4.style.color="black"
nav5.style.color="black"
hero.style.backgroundColor="white"
hero.style.color="black"
btn.style.color="black"
abt.style.backgroundColor="#f8f9fa"
tl.style.backgroundColor="#f8f9fa"
tl1.style.backgroundColor="#f8f9fa"
tl2.style.backgroundColor="#f8f9fa"
tl3.style.backgroundColor="#f8f9fa"
tl4.style.backgroundColor="#f8f9fa"
patients.style.backgroundColor="#f8f9fa"
testimonials.style.backgroundColor="white"
})


