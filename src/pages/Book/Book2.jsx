import { FaRegStar } from "react-icons/fa";

const Book2 = ({ book }) => {
  const { tags } = book;

  return (
    <div
      key={book.bookId}
      className="card bg-base-100 p-5 border-[0.5px] border-gray-400"
    >
      <figure className="bg-[#F3F3F3] lg:h-[230px] md:h-[230px]">
        <img className=" w-[166px] p-8" src={book.image} alt={book.bookName} />
      </figure>
      <div className="card-body">
        <div className="card-actions justify-start">
          {tags.map((tag,index) => (
            <div key={index} className="badge badge-soft badge-success">{tag}</div>
          ))}
        </div>
        <h2 className="card-title mt-4 text-3xl">
          {book.bookName}
          {/* <div className="badge badge-secondary">NEW</div> */}
        </h2>
        <p className="text-2xl">By: {book.author}</p>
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
  );
};

export default Book2;
