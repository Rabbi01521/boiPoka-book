import { use } from "react";
import { FaRegStar } from "react-icons/fa";
import { Link } from "react-router";

const Book = ({ bookPromise }) => {
  //   const { bookId, bookName, author, image, review, publisher, rating, tags, category
  //  } =
  //     book;

  const books = use(bookPromise);

  console.log(books);

  return (
    <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-5">
      {books.map((book) => (
        <Link to={`bookDetails/${book.bookId}`} key={book.bookId}>
          <div className="card bg-base-100 p-5 border-[0.5px] border-gray-400 lg:h-140">
            <figure className="bg-[#F3F3F3] lg:h-[230px] md:h-[230px]">
              <img
                className=" w-[166px] p-8"
                src={book.image}
                alt={book.bookName}
              />
            </figure>
            <div className="card-body">
              <div className="card-actions justify-star">
                {book.tags.map((tag, index) => (
                  <div
                    key={index}
                    className="badge badge-soft badge-success p-5 "
                  >
                    {tag}
                  </div>
                ))}
              </div>
              <h2 className="card-title mt-4 text-3xl">
                {book.bookName}
                {/* <div className="badge badge-secondary">NEW</div> */}
              </h2>
              <p className="text-xl">By: {book.author}</p>
              <div className="border-dashed border-b-2 border-gray-400 w-full my-4"></div>
              <div className="card-actions justify-between items-center">
                <div className="text-xl">
                  <p>{book.category}</p>
                </div>
                <div className="">
                  <p className="flex justify-between items-center gap-3 text-xl">
                    {book.rating} <FaRegStar />
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
};

export default Book;
