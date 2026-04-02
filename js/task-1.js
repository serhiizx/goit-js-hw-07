const liArr = document.querySelectorAll('#categories > li');

console.log('Number of categories:', liArr.length);

liArr.forEach(li => {
  const categoryName = li.querySelector('h2');
  const elements = li.querySelectorAll('ul > li');
  console.log('Category:', categoryName.textContent);
  console.log('Elements:', elements.length);
});
