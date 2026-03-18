import { Suspense, useEffect, useState } from "react";
import Book from "../Book/Book";

const Books = ({ booksData }) => {
  const [allBooks, setAllBooks] = useState([]);

  useEffect(() => {
    fetch("/booksData.json")
      .then((res) => res.json())
      .then((data) => {
        setAllBooks(data);
      });
  }, []);

  const bookPromise = fetch("./booksData.json").then((res) => res.json());

  console.log(allBooks);
  console.log(booksData);

  return (
    <div className="my-8">
      <div className="max-w-[1200px] mx-auto">
        <h2 className="text-3xl text-center mb-3">Books</h2>
        {/* {
                        allBooks.map(book => <Book key={book.bookId} book={book}></Book>)
                    } */}
        <Suspense
          fallback={
            <div className="flex justify-center items-center">
              <span className="loading loading-ball loading-xl"></span>
            </div>
          }
        >
          <Book bookPromise={bookPromise}></Book>
        </Suspense>

        {/* LoadData from Router */}
        {/* <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-5 mt-5">
          <Suspense
            fallback={
              <div className="flex justify-center items-center">
                <span className="loading loading-ball loading-xl"></span>
              </div>
            }
          >
            {booksData.map((book) => (
              <Book2 book={book} key={book.bookId}></Book2>
            ))}
          </Suspense>
        </div> */}
      </div>
    </div>
  );
};

export default Books;
