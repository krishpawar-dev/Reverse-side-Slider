import React from "react"
import { useKeenSlider } from "keen-slider/react"
import "keen-slider/keen-slider.min.css"
import "./App.css"

export default () => {
  const [sliderRef] = useKeenSlider({
    loop: true,
    rtl: true,
    slides: {
      perView: 3,
      spacing: 10,
    },
  })

  return (
    <div ref={sliderRef} className="keen-slider">
      <div className="keen-slider__slide number-slide1"><img src="https://i1-c.pinimg.com/736x/d5/8b/e3/d58be36296b024b9d4659b72726559d5.jpg" alt="" /></div>
      <div className="keen-slider__slide number-slide2"><img src="https://i.pinimg.com/736x/8f/e1/af/8fe1afab7a02ca47399103f698893fdb.jpg" alt="" /></div>
      <div className="keen-slider__slide number-slide3"><img src="https://i.pinimg.com/736x/e0/5e/ec/e05eec31225bcb3dee03442a132b284c.jpg" alt="" /></div>
      <div className="keen-slider__slide number-slide4"><img src="https://i1-c.pinimg.com/1200x/64/b8/bf/64b8bfb78efaa647e10cad8f59531473.jpg" alt="" /></div>
      <div className="keen-slider__slide number-slide5"><img src="https://i1-c.pinimg.com/1200x/b5/3b/cc/b53bcc76942483e9c16c2be520db2bca.jpg" alt="" /></div>
      <div className="keen-slider__slide number-slide6"><img src="https://i.pinimg.com/736x/fb/dc/74/fbdc74181e7335e4b1d3d91b8ad0dbf5.jpg" alt="" /></div>
    </div>
  )
}
