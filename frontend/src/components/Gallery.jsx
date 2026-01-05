import React from 'react'

const Gallery = () => {
  const gallery=["/anastase-maragos-9dzWZQWZMdE-unsplash.jpg","/charles-gaudreault-xXofYCc3hqc-unsplash.jpg","/daniel-apodaca-WdoQio6HPVA-unsplash.jpg","/edgar-chaparro-sHfo3WOgGTU-unsplash.jpg","/john-fornander-TAZoUmDqzXk-unsplash.jpg","/risen-wang-20jX9b35r_M-unsplash.jpg","/samuel-girven-fqMu99l8sqo-unsplash.jpg","/victor-freitas-WvDYdXDzkhs-unsplash (2).jpg","/victor-freitas-Yuv-iwByVRQ-unsplash.jpg"]
  return <section className='gallery'>
<h1>BETTER BEATS BEST</h1>
<div className="images">
  <div>
    {
      gallery.slice(0,3).map((element,index)=>(
<img key={index} src={element} alt="galleryImage" />
      ))
    }
  </div>
    <div>
    {
      gallery.slice(3,6).map((element,index)=>(
<img key={index} src={element} alt="galleryImage" />
      ))
    }
  </div>
    <div>
    {
      gallery.slice(6,9).map((element,index)=>(
<img key={index} src={element} alt="galleryImage" />
      ))
    }
  </div>
</div>
  </section>
}

export default Gallery
