const books = [
  {
    id: 1,
    title: 'JavaScript для початківців',
    author: 'Іван Петренко',
    year: 2021,
    description:
      'Книга знайомить з основами JavaScript та пояснює ключові поняття простою мовою.',
  },

  {
    id: 2,
    title: 'Сучасний JavaScript',
    author: 'Олена Коваль',
    year: 2020,
    description:
      'Посібник з сучасних можливостей JavaScript та прикладів їх використання.',
  },

  {
    id: 3,
    title: 'Веб-розробка з нуля',
    author: 'Андрій Мельник',
    year: 2019,
    description:
      'Книга про створення веб-застосунків з використанням HTML, CSS та JavaScript.',
  },
];

const root = document.getElementById('root');
const titleOfPage = document.createElement('h1');
titleOfPage.textContent = 'Список книг';
root.prepend(titleOfPage);

const bookContainer = document.createElement('div');
bookContainer.className = 'books-container';
root.appendChild(bookContainer);

const bookList = document.createElement('ul');
bookList.className = 'book-list';
bookContainer.appendChild(bookList);

const bookInfo = document.createElement('div');
bookInfo.className = 'book-info';
bookContainer.appendChild(bookInfo);

const bookTitle = document.createElement('h2');
bookTitle.className = 'book-title';
bookInfo.appendChild(bookTitle);

const bookAuthor = document.createElement('p');
bookAuthor.className = 'book-author';
bookInfo.appendChild(bookAuthor);

const bookYear = document.createElement('p');
bookYear.className = 'book-year';
bookInfo.appendChild(bookYear);

const bookDescripton = document.createElement('p');
bookDescripton.className = 'book-dexcription';
bookInfo.appendChild(bookDescripton);

function renderBookList() {
  books.forEach(book => {
    const listItem = document.createElement('li');
    listItem.className = 'list-item';
    bookList.appendChild(listItem);

    const titleOfBook = document.createElement('p');
    titleOfBook.className = 'book-title';
    titleOfBook.textContent = book.title;
    listItem.appendChild(titleOfBook);

    const buttonForBook = document.createElement('button');
    buttonForBook.className = 'book-button';
    buttonForBook.textContent = 'Переглянути деталі';
    listItem.appendChild(buttonForBook);

    buttonForBook.addEventListener('click', () => {
      showBookDetails(book.id);
    });
  });
}

function showBookDetails(idOfBook) {
  const book = books.find(b => b.id === idOfBook);

  if (book) {
    bookTitle.textContent = book.title;
    bookYear.textContent = 'Рік видання: ' + book.year;
    bookAuthor.textContent = 'Автор: ' + book.author;
    bookDescripton.textContent = book.description;
  }
}

renderBookList();
