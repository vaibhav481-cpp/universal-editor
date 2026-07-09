export default function decorate(block) {
  
  block.classList.add('blog-block');

  
  const title = block.querySelector('h1, h2');
  if (title) {
    title.classList.add('blog-title');
  }

  const subtitle = block.querySelector('h3, h4');
  if (subtitle) {
    subtitle.classList.add('blog-subtitle');
  }

 
  const picture = block.querySelector('picture');
  if (picture) {
    picture.classList.add('blog-picture');
  }

  
  const paragraphs = block.querySelectorAll('p');

  
  if (paragraphs[0]) {
    paragraphs[0].classList.add('blog-description');
  }

  
  if (paragraphs[1]) {
    paragraphs[1].classList.add('blog-caption');
  }

  
  if (paragraphs[2]) {
    paragraphs[2].classList.add('blog-read-time');
  }
}