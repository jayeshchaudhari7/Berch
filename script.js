gsap.registerPlugin(ScrollTrigger);

const locoScroll = new LocomotiveScroll({
  el: document.querySelector(".main"),
  smooth: true
});

locoScroll.on("scroll", ScrollTrigger.update);

ScrollTrigger.scrollerProxy(".main", {
  scrollTop(value) {
    return arguments.length
      ? locoScroll.scrollTo(value, 0, 0)
      : locoScroll.scroll.instance.scroll.y;
  },
  getBoundingClientRect() {
    return {
      top: 0,
      left: 0,
      width: window.innerWidth,
      height: window.innerHeight
    };
  }
});

ScrollTrigger.addEventListener("refresh", () => locoScroll.update());
ScrollTrigger.refresh();


var swiper = new Swiper(".mySwiper", {
  spaceBetween: 30,
  centeredSlides: true,
  autoplay: {
    delay: 2500,
    disableOnInteraction: false,
  },
});

gsap.to(".table-img img", {
  y: "-30%",
  ease: "none",
  scrollTrigger: {
    trigger: ".page3",
    scroller: ".main",
    start: "top bottom",
    end: "bottom top",
    scrub: true,
  }
});

gsap.to(".page-5-container-left img", {
  y: "-20%",
  scrollTrigger: {
    trigger: ".page5",
    scroller: ".main",
    start: "top bottom",
    end: "bottom top",
    scrub: true,
  }
});

gsap.to(".page-5-right-child-img img", {
  y: "-30%",
  scrollTrigger: {
    trigger: ".page5",
    scroller: ".main",
    start: "top bottom",
    end: "bottom -10",
    scrub: true,
  }
});

gsap.utils.toArray(".news-child").forEach(item => {
  gsap.to(item.querySelector(".news-img img"), {
    y: "25%",
    ease: "none",
    scrollTrigger: {
      trigger: item,
      scroller: ".main",
      start: "top bottom",
      end: "bottom top",
      scrub: true
    }
  });
});

gsap.to(".footer-overlay-1", {
  opacity: 0,
  scrollTrigger: {
    trigger: ".footer-img",
    scroller: ".main",
    start: "top bottom",
    end: "bottom 60%",
    scrub: true,
  }
});

gsap.to(".footer-img img", {
  y: "-20%",
  duration: 3,
  scrollTrigger: {
    trigger: ".footer",
    scroller: ".main",
    start: "top bottom",
    end: "bottom bottom",
    scrub: true,
  }
});

let tl = gsap.timeline();

tl.from(".c1 ", {
  x: "10%",
  duration: 1,
  opacity: 0,
})
tl.from(".c2 ", {
  x: "10%",
  duration: 1,
  opacity: 0,
})
tl.from(".c3 ", {
  x: "10%",
  duration: 1,
  opacity: 0,
})


gsap.from('.intro p',
  {
    y: "50%",
    duration: 1,
    opacity: 0,
    scrollTrigger: {
      trigger: ".intro p",
      scroller: ".main",
      start: "top bottom",
      end: "bottom 60%",
    }
  })
document.querySelectorAll(".intro_wrap").forEach(intro => {

  gsap.from(intro.querySelectorAll(".intro_child p"), {
    y: "80%",
    scrollTrigger: {
      trigger: intro,
      scroller: ".main",
      start: "top 85%",
      end: "bottom 60%",
      scrub: true
    }
  });

  gsap.from(intro.querySelectorAll(".intro_number h1"), {
    y: "100%",
    scrollTrigger: {
      trigger: intro,
      scroller: ".main",
      start: "top 50%",
      end: "bottom 60%",
      scrub: true,
    }
  });
});

document.querySelectorAll(".project").forEach(project => {

  gsap.from(project.querySelector(".project-left h3"), {
    y: 60,
    scrollTrigger: {
      trigger: project,
      scroller: ".main",
      start: "top 85%",
      end: "bottom 60%",
      scrub: true
    }
  });

  gsap.from(project.querySelectorAll(".project-right p"), {
    y: 40,
    stagger: 0.1,
    scrollTrigger: {
      trigger: project,
      scroller: ".main",
      start: "top 80%",
      end: "bottom 60%",
      scrub: true
    }
  });

});

gsap.from(".page5-title h1", {
  y: 60,
  scrollTrigger: {
    trigger: ".page5",
    scroller: ".main",
    start: "top 80%",
    end: "top 30%",
    scrub: true
  }
});

gsap.from(".page5-text p", {
  y: 60,
  scrollTrigger: {
    trigger: ".page5",
    scroller: ".main",
    start: "top 40%",
    end: "top 30%",
    scrub: true
  }
});

document.querySelectorAll(".news-child").forEach(news => {

  gsap.from(news.querySelector(".news-date h2"), {
    y: 40,
    opacity: 0,
    scrollTrigger: {
      trigger: news,
      scroller: ".main",
      start: "top 85%",
      end: "bottom 60%",
      scrub: true
    }
  });

  gsap.from(news.querySelector(".news-title h1"), {
    y: 60,
    scrollTrigger: {
      trigger: news,
      scroller: ".main",
      start: "top 80%",
      end: "bottom 60%",
      scrub: true
    }
  });

  gsap.from(news.querySelector(".news-link h2"), {
    y: 30,
    scrollTrigger: {
      trigger: news,
      scroller: ".main",
      start: "top 75%",
      end: "bottom 60%",
      scrub: true
    }
  });
});
