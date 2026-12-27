//Fetch data for the gallery images

async function fetchJSON() {
  try {
    const file = await fetch('./galleryData.json')
    const data = await file.json()
    return data
  } catch (error) {
    console.error('Could not fetch gallery data.')
    return []
  }
}
// Display the images from the galleryData.json
async function gallery() {
  const galleryData = await fetchJSON()

  for (const imageData of galleryData) {
    const image = document.createElement('img')
    image.src = imageData.file
    image.alt = imageData.alt
    image.style.objectPosition = imageData.objectPosition

    document.getElementById('gallery').appendChild(image)
  }
  //thumbnail
  //caption
}
gallery()

// reduce file size
// crop images to same size
// when click on image, pop out to full ratio (landscape/portrait)
// testing gitpages
