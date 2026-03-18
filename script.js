gsap.registerPlugin(ScrollTrigger)

gsap.to(".headline",{
opacity:1,
y:-20,
duration:1
})

gsap.to(".box",{
opacity:1,
y:-10,
stagger:0.3,
delay:0.5
})

gsap.to(".car",{

x:900,

scrollTrigger:{
trigger:".hero",
start:"top top",
end:"bottom top",
scrub:true
}

})